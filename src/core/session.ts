import { AuthenticationError } from './errors.ts';
import type { Call, Caller, RequestOptions } from './operation.ts';
import type { TokenStore } from './tokens.ts';
import type { Transport } from './transport.ts';

/**
 * Exchanges a refused token for a new one, or answers null when it cannot. The Front
 * API has no renewal route yet: until it does, no renewal is configured and a refused
 * token ends the session.
 */
export type Renew = (refused: string) => Promise<string | null>;

export interface SessionOptions {
  store: TokenStore;
  /** Runs once the session is over: the token was refused and could not be renewed. */
  onSessionExpired?: ((error: AuthenticationError) => void | Promise<void>) | undefined;
  renew?: Renew | undefined;
}

/**
 * The Front API session of one member: the token goes with each call that accepts
 * it, is kept after `login` and dropped after `logout`, and a refused token is renewed
 * once or ends the session.
 */
export class FrontSession implements Caller {
  readonly #transport: Transport;
  readonly #store: TokenStore;
  readonly #onSessionExpired: SessionOptions['onSessionExpired'];
  readonly #renew: Renew | undefined;
  // Concurrent calls refused with the same token wait for one renewal, rather than
  // spending the renewal token several times.
  #renewal: { refused: string; promise: Promise<string | null> } | null = null;
  // The token whose refusal ended the session, so that the calls refused with it
  // together end it once.
  #expired: string | null = null;

  constructor(transport: Transport, options: SessionOptions) {
    this.#transport = transport;
    this.#store = options.store;
    this.#onSessionExpired = options.onSessionExpired;
    this.#renew = options.renew;
  }

  async call(call: Call, options?: RequestOptions): Promise<unknown> {
    const token = call.auth === 'none' ? null : ((await this.#store.get()) ?? null);
    try {
      const body = await this.#send(call, token, options);
      await this.#after(call, body);
      return body;
    } catch (error) {
      if (!(error instanceof AuthenticationError) || error.code !== 'invalid_token' || token === null) {
        throw error;
      }
      if (call.operation === 'logout') {
        // The session was already over: signing out has nothing left to do.
        await this.#store.clear();
        return undefined;
      }
      const renewed = await this.#renewOnce(token);
      if (renewed !== null) {
        try {
          const body = await this.#send(call, renewed, options);
          await this.#after(call, body);
          return body;
        } catch (retryError) {
          if (!(retryError instanceof AuthenticationError) || retryError.code !== 'invalid_token') {
            throw retryError;
          }
          await this.#expire(renewed, retryError);
          throw retryError;
        }
      }
      await this.#expire(token, error);
      throw error;
    }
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
    if (call.operation === 'login') {
      const token = (body as { token?: unknown } | undefined)?.token;
      if (typeof token === 'string' && token !== '') {
        await this.#store.set(token);
      }
    } else if (call.operation === 'logout') {
      await this.#store.clear();
    }
  }

  async #renewOnce(refused: string): Promise<string | null> {
    if (this.#renew === undefined) {
      return null;
    }
    // Another call may have renewed it while this one was on its way.
    const current = (await this.#store.get()) ?? null;
    if (current !== null && current !== refused) {
      return current;
    }
    if (this.#renewal === null || this.#renewal.refused !== refused) {
      const promise = this.#renew(refused)
        .catch(() => null)
        .then(async (renewed) => {
          if (renewed !== null) {
            await this.#store.set(renewed);
          }
          return renewed;
        })
        .finally(() => {
          if (this.#renewal?.promise === promise) {
            this.#renewal = null;
          }
        });
      this.#renewal = { refused, promise };
    }
    return this.#renewal.promise;
  }

  async #expire(refused: string, error: AuthenticationError): Promise<void> {
    if (this.#expired === refused) {
      return;
    }
    this.#expired = refused;
    const current = (await this.#store.get()) ?? null;
    // A sign-in that happened meanwhile started a new session: leave it alone.
    if (current !== null && current !== refused) {
      return;
    }
    await this.#store.clear();
    await this.#onSessionExpired?.(error);
  }
}
