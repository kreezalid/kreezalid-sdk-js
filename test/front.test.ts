import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { AuthenticationError, BrowserNotAllowedError, FrontClient, Kreezalid, KreezalidError } from '../src/index.ts';
import { fakeFetch, frontError } from './helpers.ts';

const MARKETPLACE = 'https://goodkarma.mykreezalid.com';

describe('Front API client', () => {
  it('signs a member in, then lists their orders a page at a time', async () => {
    const { fetch, sent } = fakeFetch(
      { status: 200, body: { token: 'tok-claire', refresh_token: 'frt_claire', expires_in: 3600 } },
      {
        status: 200,
        body: {
          orders: [{ id: 9001, order_number: '2301FDSKFSDKL', status: 'accepted', amount: '129.90', currency: 'EUR' }],
          pagination: { totalResultsCount: 4, currentPage: 1, nextPage: true, prevPage: false, resultOnPageCount: 3, pageCount: 2 },
        },
      },
    );
    const kreezalid = new Kreezalid({ baseUrl: MARKETPLACE, fetch });

    const tokens = await kreezalid.front.auth.login({ email: 'claire.martin@example.com', password: 'Laine-recyclee-42' });
    const page = await kreezalid.front.orders.list({ limit: 3 });

    assert.equal(tokens.token, 'tok-claire');
    assert.equal(tokens.refresh_token, 'frt_claire');
    assert.equal(tokens.expires_in, 3600);
    assert.equal(sent[0]?.url, `${MARKETPLACE}/front_api/v1/auth/login`);
    assert.equal(sent[1]?.url, `${MARKETPLACE}/front_api/v1/orders?limit=3`);
    assert.equal(sent[1]?.headers.authorization, 'Bearer tok-claire');
    assert.equal(page.data[0]?.order_number, '2301FDSKFSDKL');
    assert.equal(page.data[0]?.amount, '129.90');
    assert.equal(page.hasMore, true);
    assert.equal(page.pagination.pageCount, 2);
  });

  it('puts path parameters in the address, encoded', async () => {
    const { fetch, sent } = fakeFetch(
      { status: 200, body: { listing: { id: 4242, title: 'Pull en laine recyclée' } } },
      { status: 200, body: { cart: { url_key: 'k7Qz/9' } } },
    );
    const front = new FrontClient({ baseUrl: `${MARKETPLACE}/`, fetch });

    const listing = await front.listings.get(4242);
    await front.carts.get('k7Qz/9');

    assert.equal(listing.title, 'Pull en laine recyclée');
    assert.equal(sent[0]?.url, `${MARKETPLACE}/front_api/v1/listings/4242`);
    assert.equal(sent[1]?.url, `${MARKETPLACE}/front_api/v1/carts/k7Qz%2F9`);
  });

  it('adds an item to a cart, then sets its shipping address', async () => {
    const { fetch, sent } = fakeFetch(
      { status: 201, body: { cart: { url_key: 'k7Qz', orders: [] } } },
      { status: 200, body: { cart: { url_key: 'k7Qz', orders: [{ id: 77 }] } } },
      { status: 200, body: { cart: { url_key: 'k7Qz', orders: [{ id: 77 }] } } },
    );
    const front = new FrontClient({ baseUrl: MARKETPLACE, fetch, tokenStore: { get: () => 'tok-claire', set: () => {}, clear: () => {} } });

    const cart = await front.carts.create();
    await front.carts.addItem(cart.url_key!, { listing_id: 4242, quantity: 1 });
    await front.carts.setCheckoutAddress('k7Qz', 15);

    assert.deepEqual(
      sent.map((request) => `${request.method} ${request.url.replace(`${MARKETPLACE}/front_api/v1`, '')}`),
      ['POST /carts', 'POST /carts/k7Qz', 'PUT /carts/k7Qz/checkout-addresses/15'],
    );
    assert.deepEqual(sent[1]?.body, { listing_id: 4242, quantity: 1 });
  });

  it('runs onSessionExpired when the API refuses the token', async () => {
    const { fetch } = fakeFetch({ status: 200, body: { token: 'tok-claire' } }, frontError(401, 'invalid_token'));
    const expired: string[] = [];
    const front = new FrontClient({ baseUrl: MARKETPLACE, fetch, onSessionExpired: (error) => void expired.push(error.code) });

    await front.auth.login({ email: 'claire.martin@example.com', password: 'Laine-recyclee-42' });
    await assert.rejects(front.auth.me(), AuthenticationError);

    assert.deepEqual(expired, ['invalid_token']);
  });

  it('sends the storefront key, and the server secret with the visitor\'s address', async () => {
    const { fetch, sent } = fakeFetch({ status: 200, body: { categories: [] } }, { status: 200, body: { categories: [] } });
    const key = 'sfk_0123456789abcdef0123456789abcdef01234567';

    await new FrontClient({ baseUrl: MARKETPLACE, fetch, storefrontKey: key, visitorIp: '198.51.100.7' }).categories.list();
    await new FrontClient({ baseUrl: MARKETPLACE, fetch, storefrontKey: key, serverSecret: 'sfs_secret', visitorIp: '198.51.100.7' }).categories.list();

    assert.equal(sent[0]?.headers['x-storefront-key'], key);
    assert.equal(sent[0]?.headers['x-storefront-visitor-ip'], undefined, 'the address is not believed without the secret');
    assert.equal(sent[1]?.headers['x-storefront-secret'], 'sfs_secret');
    assert.equal(sent[1]?.headers['x-storefront-visitor-ip'], '198.51.100.7');
  });

  it('refuses the server secret in a browser', () => {
    const scope = globalThis as { window?: unknown; document?: unknown };
    scope.window = {};
    scope.document = {};
    try {
      assert.throws(() => new FrontClient({ baseUrl: MARKETPLACE, serverSecret: 'sfs_secret' }), BrowserNotAllowedError);
      assert.doesNotThrow(() => new FrontClient({ baseUrl: MARKETPLACE, storefrontKey: 'sfk_public' }));
    } finally {
      delete scope.window;
      delete scope.document;
    }
  });

  it('calls an operation it does not cover with request()', async () => {
    const { fetch, sent } = fakeFetch({ status: 200, body: { categories: [{ id: 31, title: 'Pulls' }] } });
    const front = new FrontClient({ baseUrl: MARKETPLACE, fetch });

    const body = await front.request<{ categories: { id: number }[] }>('GET', '/categories', { query: { locale: 'fr' } });

    assert.equal(body.categories[0]?.id, 31);
    assert.equal(sent[0]?.url, `${MARKETPLACE}/front_api/v1/categories?locale=fr`);
  });

  it('throws when a success lacks the resource it announces', async () => {
    const { fetch } = fakeFetch({ status: 200, body: {} });
    const error = await new FrontClient({ baseUrl: MARKETPLACE, fetch }).listings.get(4242).catch((caught: unknown) => caught);
    assert.ok(error instanceof KreezalidError);
    assert.equal(error.code, 'unexpected_response');
  });

  it('accepts the address of the API itself, and refuses what is not an address', async () => {
    const { fetch, sent } = fakeFetch({ status: 200, body: { categories: [] } });
    await new FrontClient({ baseUrl: `${MARKETPLACE}/front_api/v1`, fetch }).categories.list();
    assert.equal(sent[0]?.url, `${MARKETPLACE}/front_api/v1/categories`);
    assert.throws(() => new FrontClient({ baseUrl: 'goodkarma.mykreezalid.com' }), /baseUrl must be an http or https address/);
  });
});
