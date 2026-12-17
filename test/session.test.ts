import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { AuthenticationError, PermissionError } from '../src/core/errors.ts';
import type { Call } from '../src/core/operation.ts';
import { FrontSession } from '../src/core/session.ts';
import { memoryStore } from '../src/core/tokens.ts';
import { Transport } from '../src/core/transport.ts';
import { type Reply, type Sent, fakeClock, fakeFetch, frontError } from './helpers.ts';

const BASE = 'https://goodkarma.mykreezalid.com/front_api/v1';

const login: Call = { operation: 'login', method: 'POST', path: '/auth/login', auth: 'none', body: { email: 'claire.martin@example.com', password: 'Laine-recyclee-42' } };
const logout: Call = { operation: 'logout', method: 'DELETE', path: '/auth/logout', auth: 'required' };
const me: Call = { operation: 'getMe', method: 'GET', path: '/auth/me', auth: 'required' };
const cart: Call = { operation: 'getCart', method: 'GET', path: '/carts/k7Qz', auth: 'optional' };

function session(replies: (Reply | ((sent: Sent) => Reply))[], options: { token?: string } = {}) {
  const { fetch, sent } = fakeFetch(...replies);
  const store = memoryStore(options.token);
  const expired: AuthenticationError[] = [];
  const front = new FrontSession(new Transport({ baseUrl: BASE, fetch }, fakeClock()), {
    store,
    onSessionExpired: (error) => {
      expired.push(error);
    },
  });
  return { front, sent, store, expired };
}

describe('sign-in and sign-out', () => {
  it('keeps the token of a sign-in and sends it with the calls that accept it', async () => {
    const { front, sent, store } = session([
      { status: 200, body: { token: 'tok-claire' } },
      { status: 200, body: { user: { id: 4242 } } },
      { status: 200, body: { cart: { url_key: 'k7Qz' } } },
    ]);

    assert.deepEqual(await front.call(login), { token: 'tok-claire' });
    assert.equal(store.get(), 'tok-claire');
    await front.call(me);
    await front.call(cart);

    assert.equal(sent[0]?.headers.authorization, undefined);
    assert.equal(sent[1]?.headers.authorization, 'Bearer tok-claire');
    assert.equal(sent[2]?.headers.authorization, 'Bearer tok-claire');
  });

  it('never sends the token to an operation that refuses a member', async () => {
    const { front, sent } = session([{ status: 200, body: { token: 'tok-new' } }], { token: 'tok-claire' });
    await front.call(login);
    assert.equal(sent[0]?.headers.authorization, undefined);
  });

  it('calls a public operation without a token as a visitor', async () => {
    const { front, sent } = session([{ status: 200, body: { cart: {} } }]);
    await front.call(cart);
    assert.equal(sent[0]?.headers.authorization, undefined);
  });

  it('forgets the token on sign-out', async () => {
    const { front, store, expired } = session([{ status: 204 }], { token: 'tok-claire' });
    await front.call(logout);
    assert.equal(store.get(), null);
    assert.equal(expired.length, 0);
  });

  it('signs out quietly when the token was already refused', async () => {
    const { front, store, expired } = session([frontError(401, 'invalid_token')], { token: 'tok-revoked' });
    assert.equal(await front.call(logout), undefined);
    assert.equal(store.get(), null);
    assert.equal(expired.length, 0);
  });
});

describe('a refused token', () => {
  it('throws an AuthenticationError, forgets the token and runs onSessionExpired', async () => {
    const { front, store, expired } = session([frontError(401, 'invalid_token', 'The access token is expired or revoked.')], {
      token: 'tok-expired',
    });

    const error = await front.call(me).catch((caught: unknown) => caught);

    assert.ok(error instanceof AuthenticationError);
    assert.equal(error.code, 'invalid_token');
    assert.equal(store.get(), null);
    assert.equal(expired.length, 1);
    assert.equal(expired[0], error);
  });

  it('runs onSessionExpired once when several calls are refused together', async () => {
    const refused = frontError(401, 'invalid_token');
    const { front, expired } = session([refused, refused, refused], { token: 'tok-expired' });

    const results = await Promise.allSettled([front.call(me), front.call(cart), front.call(me)]);

    assert.deepEqual(
      results.map((result) => result.status),
      ['rejected', 'rejected', 'rejected'],
    );
    assert.equal(expired.length, 1);
  });

  it('does not end a session that never started', async () => {
    const { front, expired } = session([frontError(401, 'invalid_token')]);
    await assert.rejects(front.call(me), AuthenticationError);
    assert.equal(expired.length, 0);
  });

  it('leaves the session alone on a refusal that is not about the token', async () => {
    const { front, store, expired } = session([frontError(403, 'signed_in')], { token: 'tok-claire' });
    await assert.rejects(front.call(cart), PermissionError);
    assert.equal(store.get(), 'tok-claire');
    assert.equal(expired.length, 0);
  });
});

describe('renewal of a refused token', () => {
  const pair = (token: string, refresh: string) => JSON.stringify({ token, refresh_token: refresh });
  const isRefresh = (sent: Sent) => sent.url.endsWith('/auth/refresh');

  it('keeps the pair of a sign-in', async () => {
    const { front, store } = session([{ status: 200, body: { token: 'tok-claire', refresh_token: 'frt_claire', expires_in: 3600 } }]);
    await front.call(login);
    const kept = JSON.parse(String(store.get()));
    assert.equal(kept.token, 'tok-claire');
    assert.equal(kept.refresh_token, 'frt_claire');
    assert.equal(typeof kept.expires_at, 'number');
  });

  it('renews once for calls refused together, then sends each again with the new token', async () => {
    let refreshes = 0;
    const answer = (sent: Sent): Reply => {
      if (isRefresh(sent)) {
        refreshes++;
        assert.deepEqual(sent.body, { refresh_token: 'frt_old' });
        assert.equal(sent.headers.authorization, undefined);
        return { status: 200, body: { token: 'tok-renewed', refresh_token: 'frt_new', expires_in: 3600 } };
      }
      return sent.headers.authorization === 'Bearer tok-renewed' ? { status: 200, body: { user: { id: 4242 } } } : frontError(401, 'invalid_token');
    };
    const { front, store, expired, sent } = session(Array(7).fill(answer), { token: pair('tok-expired', 'frt_old') });

    const results = await Promise.all([front.call(me), front.call(me), front.call(me)]);

    assert.equal(refreshes, 1);
    assert.equal(results.length, 3);
    assert.equal(JSON.parse(String(store.get())).refresh_token, 'frt_new');
    assert.equal(expired.length, 0);
    assert.equal(sent.filter((request) => request.headers.authorization === 'Bearer tok-renewed').length, 3);
  });

  it('ends the session once when the renewal is refused', async () => {
    const refused = frontError(401, 'invalid_token');
    const { front, store, expired } = session([refused, refused, refused], { token: pair('tok-expired', 'frt_old') });

    const results = await Promise.allSettled([front.call(me), front.call(me)]);

    assert.ok(results.every((result) => result.status === 'rejected' && result.reason instanceof AuthenticationError));
    assert.equal(store.get(), null);
    assert.equal(expired.length, 1);
  });

  it('ends the session when the renewed token is refused too', async () => {
    const refused = frontError(401, 'invalid_token');
    const { front, store, expired } = session(
      [refused, { status: 200, body: { token: 'tok-renewed', refresh_token: 'frt_new' } }, refused],
      { token: pair('tok-expired', 'frt_old') },
    );

    await assert.rejects(front.call(me), AuthenticationError);
    assert.equal(store.get(), null);
    assert.equal(expired.length, 1);
  });

  it('does not try to renew a token kept alone', async () => {
    const { front, sent, expired } = session([frontError(401, 'invalid_token')], { token: 'tok-thirty-days' });

    await assert.rejects(front.call(me), AuthenticationError);
    assert.equal(sent.length, 1, 'no call to /auth/refresh');
    assert.equal(expired.length, 1);
  });

  it('keeps the pair of a refresh the app makes itself', async () => {
    const refresh: Call = { operation: 'refreshToken', method: 'POST', path: '/auth/refresh', auth: 'none', body: { refresh_token: 'frt_old' } };
    const { front, store } = session([{ status: 200, body: { token: 'tok-new', refresh_token: 'frt_new' } }], { token: pair('tok-old', 'frt_old') });
    await front.call(refresh);
    assert.equal(store.get(), pair('tok-new', 'frt_new'));
  });

  it('renews in advance, and says when the access token expires', async () => {
    const before = Math.floor(Date.now() / 1000);
    const { front, store, sent } = session([
      { status: 200, body: { token: 'tok-claire', refresh_token: 'frt_claire', expires_in: 3600 } },
      { status: 200, body: { token: 'tok-next', refresh_token: 'frt_next', expires_in: 3600 } },
    ]);
    await front.call(login);
    const expiresAt = await front.expiresAt();
    assert.ok(expiresAt !== null && expiresAt >= before + 3600 && expiresAt <= before + 3601);

    assert.equal(await front.renew(), true);
    assert.deepEqual(sent[1]?.body, { refresh_token: 'frt_claire' });
    assert.equal(JSON.parse(String(store.get())).token, 'tok-next');
  });

  it('keeps the session when the network fails during a renewal, and ends it when the API refuses', async () => {
    const { front, store, expired } = session([new TypeError('fetch failed'), frontError(401, 'invalid_token')], {
      token: pair('tok-claire', 'frt_claire'),
    });

    await assert.rejects(front.renew());
    assert.equal(JSON.parse(String(store.get())).token, 'tok-claire');
    assert.equal(expired.length, 0);

    assert.equal(await front.renew(), false);
    assert.equal(store.get(), null);
    assert.equal(expired.length, 1);
  });

  it('has nothing to renew without a refresh token', async () => {
    const { front, sent } = session([], { token: 'tok-thirty-days' });
    assert.equal(await front.renew(), false);
    assert.equal(sent.length, 0);
  });
});
