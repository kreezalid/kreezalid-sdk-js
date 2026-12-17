import { FrontApi, frontApi } from '../generated/front/api.ts';
import { apiAddress } from './address.ts';
import { type AuthenticationError, BrowserNotAllowedError } from './errors.ts';
import { isBrowser } from './key-clients.ts';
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
  /**
   * One of the marketplace's storefront keys (`sfk_…`), sent in `X-Storefront-Key`. An
   * external front needs it: a call with a member's token, or from another origin than the
   * marketplace's. It is public: it may ship in a browser bundle.
   */
  storefrontKey?: string;
  /**
   * The marketplace's server secret (`sfs_…`), sent in `X-Storefront-Secret`, for a front
   * rendered on a server: with it, the API believes `visitorIp`. Never in a browser: the
   * client refuses to be built there with it.
   */
  serverSecret?: string;
  /**
   * The IP address of the visitor this client serves, sent in `X-Storefront-Visitor-IP` with
   * the server secret: rate limits and failed sign-ins are then counted per visitor. Take it
   * from your hosting platform, not from a header the visitor writes. Ignored without
   * `serverSecret`.
   */
  visitorIp?: string;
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
    if (options.serverSecret !== undefined && isBrowser()) {
      throw new BrowserNotAllowedError(
        'The server secret lets its holder speak for any visitor: create this client on your server, or drop serverSecret.',
      );
    }
    const transport = new Transport({
      baseUrl: apiAddress(options.baseUrl, frontApi.basePath),
      fetch: options.fetch,
      retry: options.retry,
      timeout: options.timeout,
      headers: { ...options.headers, ...storefrontHeaders(options) },
    });
    const session = new FrontSession(transport, {
      store: resolveTokenStore(options.tokenStore),
      onSessionExpired: options.onSessionExpired,
    });
    super(session);
    this.#session = session;
  }

  /**
   * When the member's access token expires, in seconds since the epoch; null when no member
   * is signed in or the API gave no lifetime.
   */
  async sessionExpiresAt(): Promise<number | null> {
    return this.#session.expiresAt();
  }

  /**
   * Renews the member's tokens now, before the access token expires. A call refused with an
   * expired token already renews on its own; renew in advance where a refused call could not
   * keep the new tokens, such as a server rendering a page that cannot set a cookie. True
   * when renewed; false when no member is signed in, or when the refresh token was refused,
   * which ends the session and runs `onSessionExpired`.
   */
  async renewSession(): Promise<boolean> {
    return this.#session.renew();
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

/** The headers that tell the API which front calls. */
function storefrontHeaders(options: FrontOptions): Record<string, string> {
  const headers: Record<string, string> = {};
  if (options.storefrontKey !== undefined && options.storefrontKey !== '') {
    headers['X-Storefront-Key'] = options.storefrontKey;
  }
  if (options.serverSecret !== undefined && options.serverSecret !== '') {
    headers['X-Storefront-Secret'] = options.serverSecret;
    if (options.visitorIp !== undefined && options.visitorIp !== '') {
      headers['X-Storefront-Visitor-IP'] = options.visitorIp;
    }
  }
  return headers;
}
