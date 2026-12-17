import { AuthenticationError } from './errors.ts';
import type { Call, Caller, RequestOptions } from './operation.ts';
import type { TokenStore } from './tokens.ts';
import type { Transport } from './transport.ts';

/** What a sign-in gives: the access token, and the token that renews it. */
export interface Credentials {
  token: string;
  /** Null where the marketplace gives a 30-day access token alone. */
  refreshToken: string | null;
  /** When the access token expires, in seconds since the epoch; null when unknown. */
  expiresAt: number | null;
}

export interface SessionOptions {
  store: TokenStore;
  /** Runs once the session is over: the token was refused and could not be renewed. */
  onSessionExpired?: ((error: AuthenticationError) => void | Promise<void>) | undefined;
}

/**
 * The Front API session of one member: the access token goes with each call that accepts
 * it, the pair is kept after `login` (and after a `refresh` the app makes itself) and
 * dropped after `logout`. A refused access token is renewed once with `POST /auth/refresh`,
 * and the call sent again; when the renewal is refused too, the session ends.
 */
export class FrontSession implements Caller {
  readonly #transport: Transport;
  readonly #store: TokenStore;
  readonly #onSessionExpired: SessionOptions['onSessionExpired'];
  // Concurrent calls refused with the same token wait for one renewal, rather than
  // spending the refresh token several times.
  #renewal: { refused: string; promise: Promise<Credentials | null> } | null = null;
  // The token whose refusal ended the session, so that the calls refused with it
  // together end it once.
  #expired: string | null = null;

  constructor(transport: Transport, options: SessionOptions) {
    this.#transport = transport;
    this.#store = options.store;
    this.#onSessionExpired = options.onSessionExpired;
  }

  async call(call: Call, options?: RequestOptions): Promise<unknown> {
    const held = call.auth === 'none' ? null : await this.#read();
    try {
      const body = await this.#send(call, held?.token ?? null, options);
      await this.#after(call, body);
      return body;
    } catch (error) {
      if (!(error instanceof AuthenticationError) || error.code !== 'invalid_token' || held === null) {
        throw error;
      }
      if (call.operation === 'logout') {
        // The session was already over: signing out has nothing left to do.
        await this.#store.clear();
        return undefined;
      }
      const renewed = await this.#renewOnce(held);
      if (renewed !== null) {
        try {
          const body = await this.#send(call, renewed.token, options);
          await this.#after(call, body);
          return body;
        } catch (retryError) {
          if (!(retryError instanceof AuthenticationError) || retryError.code !== 'invalid_token') {
            throw retryError;
          }
          await this.#expire(renewed.token, retryError);
          throw retryError;
        }
      }
      await this.#expire(held.token, error);
      throw error;
    }
  }

  /** When the member's access token expires, in seconds since the epoch; null when unknown or signed out. */
  async expiresAt(): Promise<number | null> {
    return (await this.#read())?.expiresAt ?? null;
  }

  /**
   * Renews the pair now, before the access token expires: a server that cannot write its
   * cookie while it renders a page renews in advance, where it can. True when renewed;
   * false when there is nothing to renew, or when the API refused the refresh token, which
   * ends the session. A network failure is thrown and leaves the session as it was.
   */
  async renew(): Promise<boolean> {
    const held = await this.#read();
    if (held === null || held.refreshToken === null) {
      return false;
    }
    const renewed = await this.#renewOnce(held);
    if (renewed === null) {
      await this.#expire(
        held.token,
        new AuthenticationError({ status: 401, code: 'invalid_token', message: 'The refresh token was refused: sign in again.' }),
      );
      return false;
    }
    return true;
  }

  async #send(call: Call, token: string | null, options: RequestOptions | undefined): Promise<unknown> {
    const headers: Record<string, string> = token === null ? {} : { Authorization: `Bearer ${token}` };
    const response = await this.#transport.send(
      { method: call.method, path: call.path, query: call.query, body: call.body, headers },
      options,
    );
    return response.body;
  }

  async #after(call: Call, body: unknown): Promise<void> {
    if (call.operation === 'login' || call.operation === 'refreshToken') {
      const credentials = credentialsOf(body);
      if (credentials !== null) {
        await this.#store.set(serialize(credentials));
      }
    } else if (call.operation === 'logout') {
      await this.#store.clear();
    }
  }

  async #read(): Promise<Credentials | null> {
    return parse((await this.#store.get()) ?? null);
  }

  async #renewOnce(refused: Credentials): Promise<Credentials | null> {
    // Another call may have renewed it while this one was on its way.
    const current = await this.#read();
    if (current !== null && current.token !== refused.token) {
      return current;
    }
    if (refused.refreshToken === null) {
      return null;
    }
    if (this.#renewal === null || this.#renewal.refused !== refused.token) {
      const promise = this.#renew(refused.refreshToken)
        // A refused refresh token ends the session; a network failure does not.
        .catch((error: unknown) => {
          if (error instanceof AuthenticationError) {
            return null;
          }
          throw error;
        })
        .then(async (renewed) => {
          if (renewed !== null) {
            await this.#store.set(serialize(renewed));
          }
          return renewed;
        })
        .finally(() => {
          if (this.#renewal?.promise === promise) {
            this.#renewal = null;
          }
        });
      this.#renewal = { refused: refused.token, promise };
    }
    return this.#renewal.promise;
  }

  async #renew(refreshToken: string): Promise<Credentials | null> {
    const response = await this.#transport.send({
      method: 'POST',
      path: '/auth/refresh',
      body: { refresh_token: refreshToken },
    });
    return credentialsOf(response.body);
  }

  async #expire(refused: string, error: AuthenticationError): Promise<void> {
    if (this.#expired === refused) {
      return;
    }
    this.#expired = refused;
    const current = await this.#read();
    // A sign-in that happened meanwhile started a new session: leave it alone.
    if (current !== null && current.token !== refused) {
      return;
    }
    await this.#store.clear();
    await this.#onSessionExpired?.(error);
  }
}

/** The pair in the body of `POST /auth/login` or `POST /auth/refresh`. */
function credentialsOf(body: unknown): Credentials | null {
  const fields = typeof body === 'object' && body !== null ? (body as { token?: unknown; refresh_token?: unknown }) : {};
  if (typeof fields.token !== 'string' || fields.token === '') {
    return null;
  }
  return {
    token: fields.token,
    refreshToken: typeof fields.refresh_token === 'string' && fields.refresh_token !== '' ? fields.refresh_token : null,
    expiresAt: expiryOf(body),
  };
}

/** `expires_at` as kept in a store, or `expires_in` counted from now as the API sends it. */
function expiryOf(body: unknown): number | null {
  const fields = body as { expires_at?: unknown; expires_in?: unknown };
  if (typeof fields.expires_at === 'number') {
    return fields.expires_at;
  }
  return typeof fields.expires_in === 'number' ? Math.floor(Date.now() / 1000) + fields.expires_in : null;
}

/**
 * What a store holds: the pair as JSON. A value that is not JSON is an access token alone,
 * as a store filled before renewal, or by the app itself, holds it.
 */
export function parse(value: string | null): Credentials | null {
  if (value === null || value === '') {
    return null;
  }
  if (value.startsWith('{')) {
    try {
      const read = JSON.parse(value) as { token?: unknown; refresh_token?: unknown };
      return credentialsOf(read);
    } catch {
      return null;
    }
  }
  return { token: value, refreshToken: null, expiresAt: null };
}

export function serialize(credentials: Credentials): string {
  return credentials.refreshToken === null
    ? credentials.token
    : JSON.stringify({ token: credentials.token, refresh_token: credentials.refreshToken, expires_at: credentials.expiresAt ?? undefined });
}
