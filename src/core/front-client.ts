import { FrontApi, frontApi } from '../generated/front/api.ts';
import type { AuthenticationError } from './errors.ts';
import type { HttpMethod, OperationAuth } from './operation.ts';
import { FrontSession } from './session.ts';
import { type TokenStoreOption, resolveTokenStore } from './tokens.ts';
import { type RetryOptions, Transport } from './transport.ts';

export interface FrontOptions {
  /**
   * The marketplace's address, such as `https://acme.mykreezalid.com`, or its own
   * domain when it has one. An empty string calls the page's own origin.
   */
  baseUrl: string;
  /** Where the member's token is kept. Default `memory`. */
  tokenStore?: TokenStoreOption;
  /** Runs when the API refuses the member's token: send them back to the sign-in page. */
  onSessionExpired?: (error: AuthenticationError) => void | Promise<void>;
  /** For a runtime without a global `fetch`, or to add caching or tracing around it. */
  fetch?: typeof fetch;
  /** New attempts after a 429 or a 503, or `false` for none. */
  retry?: RetryOptions | false;
  /** Milliseconds before a request is abandoned. Default 30,000. */
  timeout?: number;
  /** Sent with every request, such as `Accept-Language`. */
  headers?: Record<string, string>;
}

export interface RawRequest {
  query?: object;
  body?: unknown;
  /** Whether to send the member's token. Default `optional`: when there is one. */
  auth?: OperationAuth;
  signal?: AbortSignal;
  headers?: Record<string, string>;
}

/** The Front API, for one member at a time: a buyer or a seller of the marketplace. */
export class FrontClient extends FrontApi {
  readonly #session: FrontSession;

  constructor(options: FrontOptions) {
    const transport = new Transport({
      baseUrl: apiAddress(options.baseUrl, frontApi.basePath),
      fetch: options.fetch,
      retry: options.retry,
      timeout: options.timeout,
      headers: options.headers,
    });
    const session = new FrontSession(transport, {
      store: resolveTokenStore(options.tokenStore),
      onSessionExpired: options.onSessionExpired,
    });
    super(session);
    this.#session = session;
  }

  /**
   * Calls an operation the SDK does not cover yet, with the same token, retries and
   * errors. `path` is relative to the API: `/categories`, not `/front_api/v1/categories`.
   */
  async request<T = unknown>(method: HttpMethod, path: string, request: RawRequest = {}): Promise<T> {
    const options = { signal: request.signal, headers: request.headers };
    return (await this.#session.call(
      { operation: 'request', method, path, auth: request.auth ?? 'optional', query: request.query, body: request.body },
      options,
    )) as T;
  }
}

function apiAddress(baseUrl: string, basePath: string): string {
  const base = baseUrl.trim().replace(/\/+$/, '');
  if (base !== '' && !/^https?:\/\/[^/]+/i.test(base)) {
    throw new TypeError(`baseUrl must be an http or https address, such as https://acme.mykreezalid.com; got "${baseUrl}".`);
  }
  return base.endsWith(basePath) ? base : `${base}${basePath}`;
}
