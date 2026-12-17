// Where the Front API session of a member is kept between calls.
//
// A store holds one opaque string: the access token and the refresh token that renews it,
// written by the client. A store keeps it as it is and never reads it.

export interface TokenStore {
  get(): string | null | undefined | Promise<string | null | undefined>;
  set(value: string): void | Promise<void>;
  clear(): void | Promise<void>;
}

export type TokenStoreOption = 'memory' | 'localStorage' | TokenStore;

/** Lives as long as the client: scripts, tests, short-lived processes. */
export function memoryStore(initial?: string): TokenStore {
  let value: string | null = initial ?? null;
  return {
    get: () => value,
    set: (next) => {
      value = next;
    },
    clear: () => {
      value = null;
    },
  };
}

/** Kept by the browser across page loads, for a single-page app. */
export function localStorageStore(key = 'kreezalid_token'): TokenStore {
  const storage = (globalThis as { localStorage?: Storage }).localStorage;
  if (storage === undefined) {
    throw new TypeError('localStorage is not available here: use cookieStore() for server rendering, or the memory store.');
  }
  return {
    get: () => storage.getItem(key),
    set: (value) => storage.setItem(key, value),
    clear: () => storage.removeItem(key),
  };
}

export interface CookieOptions {
  /** Default `kreezalid_token`. */
  name?: string;
  /** Default `/`. */
  path?: string;
  domain?: string;
  /** Seconds. Default 30 days, the lifetime of a Front API refresh token. */
  maxAge?: number;
  /** Default true. Browsers accept a secure cookie on http://localhost, not on another plain-HTTP address. */
  secure?: boolean;
  /** Default `Lax`. */
  sameSite?: 'Strict' | 'Lax' | 'None';
}

/** A Fetch API request, or a Node.js one (Express, the `http` module). */
export type CookieRequest = { headers: Headers } | { headers: { cookie?: string | string[] | undefined } };

/** Fetch API headers or response, or a Node.js response (Express, the `http` module). */
export type CookieResponse =
  | Headers
  | { headers: Headers }
  | {
      getHeader(name: string): number | string | string[] | undefined;
      setHeader(name: string, value: string | string[]): unknown;
    };

/**
 * Keeps the token in an `httpOnly` cookie, for server rendering: the browser carries
 * it, the page's scripts cannot read it. Create one store per incoming request.
 */
export function cookieStore(request: CookieRequest, response: CookieResponse, options: CookieOptions = {}): TokenStore {
  const name = options.name ?? 'kreezalid_token';
  // The request carries the cookie as it was when the page was asked for: after a
  // sign-in or a sign-out during this request, the store answers with the new value.
  let changed: { value: string | null } | null = null;

  const write = (value: string, maxAge: number): void => {
    const attributes = [
      `${name}=${encodeURIComponent(value)}`,
      `Path=${options.path ?? '/'}`,
      `Max-Age=${maxAge}`,
      'HttpOnly',
      `SameSite=${options.sameSite ?? 'Lax'}`,
    ];
    if (options.domain !== undefined) {
      attributes.push(`Domain=${options.domain}`);
    }
    if (options.secure ?? true) {
      attributes.push('Secure');
    }
    appendSetCookie(response, attributes.join('; '));
  };

  return {
    get: () => (changed !== null ? changed.value : readCookie(cookieHeader(request), name)),
    set: (value) => {
      changed = { value };
      write(value, options.maxAge ?? 30 * 24 * 60 * 60);
    },
    clear: () => {
      changed = { value: null };
      write('', 0);
    },
  };
}

export function resolveTokenStore(option: TokenStoreOption | undefined): TokenStore {
  if (option === undefined || option === 'memory') {
    return memoryStore();
  }
  if (option === 'localStorage') {
    return localStorageStore();
  }
  return option;
}

function cookieHeader(request: CookieRequest): string {
  const headers = request.headers;
  if (typeof (headers as Headers).get === 'function') {
    return (headers as Headers).get('cookie') ?? '';
  }
  const value = (headers as { cookie?: string | string[] }).cookie;
  return Array.isArray(value) ? value.join('; ') : (value ?? '');
}

function readCookie(header: string, name: string): string | null {
  for (const pair of header.split(';')) {
    const index = pair.indexOf('=');
    if (index > 0 && pair.slice(0, index).trim() === name) {
      const value = pair.slice(index + 1).trim();
      try {
        return value === '' ? null : decodeURIComponent(value);
      } catch {
        return null;
      }
    }
  }
  return null;
}

function appendSetCookie(response: CookieResponse, cookie: string): void {
  if (typeof (response as Headers).append === 'function') {
    (response as Headers).append('Set-Cookie', cookie);
    return;
  }
  if ('headers' in response && typeof (response.headers as Headers).append === 'function') {
    (response.headers as Headers).append('Set-Cookie', cookie);
    return;
  }
  const node = response as Extract<CookieResponse, { setHeader: unknown }>;
  const current = node.getHeader('Set-Cookie');
  const list = current === undefined ? [] : Array.isArray(current) ? current : [String(current)];
  node.setHeader('Set-Cookie', [...list, cookie]);
}
