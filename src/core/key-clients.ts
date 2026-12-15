import { AdminApi, adminApi } from '../generated/admin/api.ts';
import { PartnersApi, partnersApi } from '../generated/partners/api.ts';
import { apiAddress } from './address.ts';
import { BrowserNotAllowedError } from './errors.ts';
import type { RawRequest } from './front-client.ts';
import type { Call, Caller, HttpMethod, RequestOptions } from './operation.ts';
import { type RetryOptions, Transport } from './transport.ts';

/** An API key and its secret, from the marketplace's back office. */
export interface KeyAndSecret {
  key: string;
  secret: string;
}

export interface KeyClientOptions extends KeyAndSecret {
  /** The marketplace's address, such as `https://acme.mykreezalid.com`, or its own domain when it has one. */
  baseUrl: string;
  /** For a runtime without a global `fetch`, or to add caching or tracing around it. */
  fetch?: typeof fetch;
  /** New attempts after a 429 or a 503, or `false` for none. */
  retry?: RetryOptions | false;
  /** Milliseconds before a request is abandoned. Default 30,000. */
  timeout?: number;
  /** Sent with every request. */
  headers?: Record<string, string>;
}

/** Sends every call with the key and the secret, as HTTP Basic credentials. */
class KeyCaller implements Caller {
  readonly #transport: Transport;
  readonly #authorization: string;

  constructor(options: KeyClientOptions, basePath: string) {
    if (typeof options.key !== 'string' || options.key === '' || typeof options.secret !== 'string' || options.secret === '') {
      throw new TypeError('An API key and its secret are both needed: { key, secret }.');
    }
    this.#transport = new Transport({
      baseUrl: apiAddress(options.baseUrl, basePath),
      fetch: options.fetch,
      retry: options.retry,
      timeout: options.timeout,
      headers: options.headers,
    });
    this.#authorization = `Basic ${base64(`${options.key}:${options.secret}`)}`;
  }

  async call(call: Call, options?: RequestOptions): Promise<unknown> {
    const headers: Record<string, string> = call.auth === 'none' ? {} : { Authorization: this.#authorization };
    const response = await this.#transport.send(
      { method: call.method, path: call.path, query: call.query, body: call.body, headers },
      options,
    );
    return response.body;
  }

  request(method: HttpMethod, path: string, request: RawRequest): Promise<unknown> {
    return this.call(
      { operation: 'request', method, path, auth: request.auth ?? 'required', query: request.query, body: request.body },
      { signal: request.signal, headers: request.headers },
    );
  }
}

/** The Admin API, for the whole marketplace, with an administrator's key and secret. Server side only. */
export class AdminClient extends AdminApi {
  readonly #caller: KeyCaller;

  constructor(options: KeyClientOptions) {
    refuseBrowser(
      'The Admin API acts for the whole marketplace with an administrator\'s key and secret, which anyone who opens this page could read. Call it from a server.',
    );
    const caller = new KeyCaller(options, adminApi.basePath);
    super(caller);
    this.#caller = caller;
  }

  /**
   * Calls an operation the SDK does not cover yet, with the same credentials, retries
   * and errors. `path` is relative to the API: `/listings`, not `/api/v1/listings`.
   */
  async request<T = unknown>(method: HttpMethod, path: string, request: RawRequest = {}): Promise<T> {
    return (await this.#caller.request(method, path, request)) as T;
  }
}

/** The Partners API, for one seller, with the key and secret of their account. Server side only. */
export class PartnersClient extends PartnersApi {
  readonly #caller: KeyCaller;

  constructor(options: KeyClientOptions) {
    refuseBrowser(
      'The Partners API acts for a seller with the key and secret of their account, which anyone who opens this page could read. Call it from a server.',
    );
    const caller = new KeyCaller(options, partnersApi.basePath);
    super(caller);
    this.#caller = caller;
  }

  /**
   * Calls an operation the SDK does not cover yet, with the same credentials, retries
   * and errors. `path` is relative to the API: `/stores`, not `/api/partners/v1/stores`.
   */
  async request<T = unknown>(method: HttpMethod, path: string, request: RawRequest = {}): Promise<T> {
    return (await this.#caller.request(method, path, request)) as T;
  }
}

/** A page, or a worker started by one: the code and anything it holds can be read by its visitor. */
export function isBrowser(): boolean {
  const scope = globalThis as { window?: unknown; document?: unknown; WorkerGlobalScope?: unknown; importScripts?: unknown };
  const page = typeof scope.window === 'object' && scope.window !== null && typeof scope.document === 'object' && scope.document !== null;
  const worker = typeof scope.WorkerGlobalScope === 'function' && typeof scope.importScripts === 'function';
  return page || worker;
}

function refuseBrowser(message: string): void {
  if (isBrowser()) {
    throw new BrowserNotAllowedError(message);
  }
}

/** Base64 of the UTF-8 bytes: `btoa` alone refuses a character beyond Latin-1. */
function base64(text: string): string {
  let binary = '';
  for (const byte of new TextEncoder().encode(text)) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}
