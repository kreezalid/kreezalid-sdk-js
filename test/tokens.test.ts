import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { cookieStore, localStorageStore, memoryStore, resolveTokenStore } from '../src/core/tokens.ts';

describe('token stores', () => {
  it('keeps the token in memory by default', () => {
    const store = resolveTokenStore(undefined);
    assert.equal(store.get(), null);
    store.set('tok-claire');
    assert.equal(store.get(), 'tok-claire');
    store.clear();
    assert.equal(store.get(), null);
    assert.equal(memoryStore('tok-start').get(), 'tok-start');
  });

  it('refuses localStorage where there is none, as during server rendering', () => {
    assert.throws(() => localStorageStore(), /localStorage is not available here/);
  });

  it('keeps the token in localStorage in a browser', (context) => {
    const items = new Map<string, string>();
    const storage = {
      getItem: (key: string) => items.get(key) ?? null,
      setItem: (key: string, value: string) => void items.set(key, value),
      removeItem: (key: string) => void items.delete(key),
    };
    (globalThis as { localStorage?: unknown }).localStorage = storage;
    context.after(() => delete (globalThis as { localStorage?: unknown }).localStorage);

    const store = resolveTokenStore('localStorage');
    store.set('tok-claire');
    assert.equal(items.get('kreezalid_token'), 'tok-claire');
    assert.equal(store.get(), 'tok-claire');
    store.clear();
    assert.equal(items.has('kreezalid_token'), false);
  });
});

describe('cookie store', () => {
  it('reads the token from the request and writes an httpOnly cookie, with Fetch API objects', () => {
    const request = new Request('https://shop.example.com/account', { headers: { Cookie: 'theme=dark; kreezalid_token=tok%2Fclaire' } });
    const headers = new Headers();
    const store = cookieStore(request, headers);

    assert.equal(store.get(), 'tok/claire');
    store.set('tok-renewed');
    assert.equal(store.get(), 'tok-renewed');
    assert.equal(
      headers.get('Set-Cookie'),
      'kreezalid_token=tok-renewed; Path=/; Max-Age=2592000; HttpOnly; SameSite=Lax; Secure',
    );
  });

  it('expires the cookie on sign-out, and answers null for the rest of the request', () => {
    const response = new Response(null);
    const store = cookieStore({ headers: new Headers({ cookie: 'kreezalid_token=tok-claire' }) }, response);
    store.clear();
    assert.equal(store.get(), null);
    assert.equal(response.headers.get('Set-Cookie'), 'kreezalid_token=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax; Secure');
  });

  it('works with Node.js request and response objects, keeping their other cookies', () => {
    const written: Record<string, string | string[]> = { 'Set-Cookie': 'session=abc' };
    const response = {
      getHeader: (name: string) => written[name],
      setHeader: (name: string, value: string | string[]) => {
        written[name] = value;
      },
    };
    const store = cookieStore({ headers: { cookie: 'sid=1; kreezalid_token=tok-claire' } }, response, {
      name: 'krz',
      secure: false,
      sameSite: 'Strict',
      domain: 'shop.example.com',
      maxAge: 3600,
    });

    assert.equal(store.get(), null);
    store.set('tok-new');
    assert.deepEqual(written['Set-Cookie'], [
      'session=abc',
      'krz=tok-new; Path=/; Max-Age=3600; HttpOnly; SameSite=Strict; Domain=shop.example.com',
    ]);
  });
});
