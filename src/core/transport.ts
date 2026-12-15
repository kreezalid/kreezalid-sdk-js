import { ConnectionError, KreezalidError, errorFromResponse } from './errors.ts';
import type { HttpMethod, RequestOptions } from './operation.ts';

export interface RetryOptions {
  /** New attempts after a 429 or a 503. Default 2. */
  retries?: number;
  /**
   * Longest wait in seconds the client accepts before a new attempt. A `Retry-After`
   * beyond it is not waited for: the error is thrown at once. Default 60, the length
   * of the API's per-minute window; a daily limit asks for hours.
   */
  maxWait?: number;
}

export interface TransportOptions {
  /** Address of the API: the marketplace's address followed by the API's base path. */
  baseUrl: string;
  fetch?: typeof fetch;
  retry?: RetryOptions | false;
  /** Milliseconds before a request is abandoned. Default 30,000; 0 waits as long as fetch does. */
  timeout?: number;
  /** Sent with every request. */
  headers?: Record<string, string>;
}

export interface ApiRequest {
  method: HttpMethod;
  path: string;
  query?: object | undefined;
  body?: unknown;
  headers?: Record<string, string>;
}

export interface ApiResponse {
  status: number;
  headers: Headers;
  body: unknown;
}

/** For the tests: waiting and drawing lots are the two things they need to control. */
export interface Clock {
  sleep(milliseconds: number, signal?: AbortSignal): Promise<void>;
  random(): number;
}

const RETRIED = new Set([429, 503]);

const realClock: Clock = {
  sleep: (milliseconds, signal) =>
    new Promise((resolve, reject) => {
      if (signal?.aborted) {
        reject(signal.reason);
        return;
      }
      const timer = setTimeout(() => {
        signal?.removeEventListener('abort', abort);
        resolve();
      }, milliseconds);
      const abort = (): void => {
        clearTimeout(timer);
        reject(signal?.reason);
      };
      signal?.addEventListener('abort', abort, { once: true });
    }),
  random: Math.random,
};

/**
 * Sends requests to one API: JSON in and out, errors turned into KreezalidError,
 * and a new attempt after a 429 or a 503. Credentials are added by the caller.
 */
export class Transport {
  readonly baseUrl: string;
  readonly #fetch: typeof fetch;
  readonly #retries: number;
  readonly #maxWait: number;
  readonly #timeout: number;
  readonly #headers: Record<string, string>;
  readonly #clock: Clock;

  constructor(options: TransportOptions, clock: Clock = realClock) {
    this.baseUrl = options.baseUrl.replace(/\/+$/, '');
    // Bound to the global object: some runtimes refuse `fetch` called as a method of another.
    this.#fetch = options.fetch ?? ((input, init) => globalThis.fetch(input, init));
    this.#retries = options.retry === false ? 0 : (options.retry?.retries ?? 2);
    this.#maxWait = options.retry === false ? 0 : (options.retry?.maxWait ?? 60);
    this.#timeout = options.timeout ?? 30_000;
    this.#headers = options.headers ?? {};
    this.#clock = clock;
  }

  async send(request: ApiRequest, options: RequestOptions = {}): Promise<ApiResponse> {
    const url = this.url(request.path, request.query);
    const headers: Record<string, string> = { Accept: 'application/json', ...this.#headers, ...request.headers, ...options.headers };
    let body: string | undefined;
    if (request.body !== undefined) {
      body = JSON.stringify(request.body);
      headers['Content-Type'] = 'application/json';
    }
    if (request.method !== 'GET') {
      // The API refuses a write signed by its session cookie unless it comes with JSON or
      // this header: the guard against a form posted from another site.
      headers['X-Requested-With'] = 'XMLHttpRequest';
    }

    for (let attempt = 0; ; attempt++) {
      const response = await this.#exchange(url, { method: request.method, headers, body }, options.signal);
      if (response.status >= 200 && response.status < 300) {
        return response;
      }

      const retryAfter = parseRetryAfter(response.headers.get('Retry-After'));
      const error = errorFromResponse(response.status, response.headers, response.body, retryAfter);
      if (!RETRIED.has(response.status) || attempt >= this.#retries) {
        throw error;
      }
      const wait = retryAfter ?? this.#backoff(attempt);
      if (wait > this.#maxWait) {
        throw error;
      }
      await this.#clock.sleep(wait * 1000, options.signal);
    }
  }

  url(path: string, query?: object): string {
    const search = query === undefined ? '' : queryString(query);
    return `${this.baseUrl}${path.startsWith('/') ? path : `/${path}`}${search === '' ? '' : `?${search}`}`;
  }

  /** Seconds before attempt `attempt + 1`, when the API did not say: 1, then 2, give or take a fifth. */
  #backoff(attempt: number): number {
    const base = 2 ** attempt;
    return base * (0.8 + 0.4 * this.#clock.random());
  }

  async #exchange(url: string, init: RequestInit, signal: AbortSignal | undefined): Promise<ApiResponse> {
    const signals = [signal, this.#timeout > 0 ? AbortSignal.timeout(this.#timeout) : undefined].filter(
      (candidate): candidate is AbortSignal => candidate !== undefined,
    );
    let response: Response;
    try {
      response = await this.#fetch(url, { ...init, signal: signals.length > 0 ? AbortSignal.any(signals) : null });
    } catch (error) {
      if (signal?.aborted) {
        throw signal.reason;
      }
      const timedOut = error instanceof DOMException && error.name === 'TimeoutError';
      throw new ConnectionError({
        status: 0,
        code: timedOut ? 'timeout' : 'connection_failed',
        message: timedOut ? `No response within ${this.#timeout} ms.` : `The request to ${url} failed.`,
        cause: error,
      });
    }

    const text = await response.text();
    let body: unknown = undefined;
    if (text !== '') {
      const type = response.headers.get('Content-Type') ?? '';
      if (type.includes('json')) {
        try {
          body = JSON.parse(text);
        } catch (cause) {
          if (response.ok) {
            throw new KreezalidError({
              status: response.status,
              code: 'unexpected_response',
              message: 'The response announced JSON and is not.',
              body: text,
              headers: response.headers,
              cause,
            });
          }
          body = text;
        }
      } else {
        body = text;
      }
    }
    return { status: response.status, headers: response.headers, body };
  }
}

/**
 * `key=value` pairs the platform reads back: a list as `key[]=a&key[]=b`, an object as
 * `key[name]=value` (nested as deep as it goes), `true` and `false` as words, and nothing
 * for `undefined` or `null`.
 */
export function queryString(query: object): string {
  const pairs: string[] = [];
  const add = (key: string, value: unknown): void => {
    if (value === undefined || value === null) {
      return;
    }
    if (Array.isArray(value)) {
      for (const item of value) {
        add(`${key}[]`, item);
      }
      return;
    }
    if (typeof value === 'object') {
      for (const [name, item] of Object.entries(value)) {
        add(`${key}[${name}]`, item);
      }
      return;
    }
    pairs.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
  };
  for (const [key, value] of Object.entries(query)) {
    add(key, value);
  }
  return pairs.join('&');
}

/** `Retry-After` in seconds, given as a number of seconds or as a date. */
export function parseRetryAfter(value: string | null, now: number = Date.now()): number | null {
  if (value === null || value.trim() === '') {
    return null;
  }
  if (/^\d+$/.test(value.trim())) {
    return Number(value.trim());
  }
  const date = Date.parse(value);
  return Number.isNaN(date) ? null : Math.max(0, Math.ceil((date - now) / 1000));
}
