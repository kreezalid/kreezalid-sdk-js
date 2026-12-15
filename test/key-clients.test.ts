import assert from 'node:assert/strict';
import { afterEach, describe, it } from 'node:test';
import {
  AdminClient,
  BrowserNotAllowedError,
  Kreezalid,
  PartnersClient,
  PermissionError,
  ValidationError,
} from '../src/index.ts';
import { fakeFetch } from './helpers.ts';

const MARKETPLACE = 'https://goodkarma.mykreezalid.com';
const ADMIN = { key: 'ak_goodkarma', secret: 'Recyclage-2026' };
const SELLER = { key: 'pk_atelier_lin', secret: 'Lin-lave-17' };

function basic(key: string, secret: string): string {
  return `Basic ${Buffer.from(`${key}:${secret}`, 'utf8').toString('base64')}`;
}

function listingsPage(ids: number[], currentPage: number, nextPage: boolean) {
  return {
    status: 200,
    body: {
      listings: ids.map((id) => ({ id, title: `Annonce ${id}` })),
      pagination: { totalResultsCount: 5, currentPage, nextPage, prevPage: currentPage > 1, resultOnPageCount: ids.length, pageCount: 3 },
    },
  };
}

describe('Admin API client', () => {
  it('signs every call with the key and the secret, under /api/v1', async () => {
    const { fetch, sent } = fakeFetch({ status: 200, body: { product: { id: 4242, title: 'Table en chêne massif' } } });
    const admin = new AdminClient({ baseUrl: MARKETPLACE, ...ADMIN, fetch });

    const listing = await admin.listings.get(4242);

    assert.equal(listing.title, 'Table en chêne massif');
    assert.equal(sent[0]?.url, `${MARKETPLACE}/api/v1/listings/4242`);
    assert.equal(sent[0]?.headers.authorization, basic(ADMIN.key, ADMIN.secret));
  });

  it('goes through every listing, a hundred a page unless told otherwise', async () => {
    const { fetch, sent } = fakeFetch(listingsPage([5, 4], 1, true), listingsPage([4, 3], 2, true), listingsPage([2, 1], 3, false));
    const admin = new AdminClient({ baseUrl: MARKETPLACE, ...ADMIN, fetch });

    const ids: number[] = [];
    for await (const listing of admin.listings.iterate({ status: 'published' })) {
      ids.push(listing.id!);
    }

    assert.deepEqual(ids, [5, 4, 3, 2, 1]);
    assert.deepEqual(
      sent.map((request) => request.url.replace(`${MARKETPLACE}/api/v1`, '')),
      ['/listings?limit=100&status=published&page=1', '/listings?limit=100&status=published&page=2', '/listings?limit=100&status=published&page=3'],
    );
  });

  it('reads the attribute values a 422 refused as fields', async () => {
    const { fetch } = fakeFetch({
      status: 422,
      body: {
        id: null,
        success: false,
        message: 'The value "Nikee" is not an option of the attribute "brand". Did you mean "Nike"?',
        errors: [{ code: 'unknown_option', attribute: 'brand', value: 'Nikee', message: 'The value "Nikee" is not an option.', closest: 'Nike' }],
      },
    });
    const admin = new AdminClient({ baseUrl: MARKETPLACE, ...ADMIN, fetch });

    const error = await admin.listings.update(4242, { attributes: { brand: 'Nikee' } } as never).catch((caught: unknown) => caught);

    assert.ok(error instanceof ValidationError);
    assert.equal(error.code, 'validation_failed');
    assert.equal(error.fields['attributes.brand'], 'The value "Nikee" is not an option.');
    assert.equal(error.errors[0]?.code, 'unknown_option');
    assert.equal(error.errors[0]?.closest, 'Nike');
  });

  it('derives the code of a refusal from its status, the Admin API naming none', async () => {
    const { fetch } = fakeFetch({ status: 403, body: { message: 'Permission denied, wrong credentials', url: '/api/v1/listings.json', code: 403 } });
    const admin = new AdminClient({ baseUrl: MARKETPLACE, ...ADMIN, fetch });

    const error = await admin.listings.list().catch((caught: unknown) => caught);

    assert.ok(error instanceof PermissionError);
    assert.equal(error.code, 'forbidden');
    assert.equal(error.message, 'Permission denied, wrong credentials');
  });

  it('calls an operation it does not cover with request(), with the same credentials', async () => {
    const { fetch, sent } = fakeFetch({ status: 200, body: { webhooks: [] } });
    const admin = new AdminClient({ baseUrl: MARKETPLACE, ...ADMIN, fetch });

    await admin.request('GET', '/webhooks', { query: { topic: 'order.created' } });

    assert.equal(sent[0]?.url, `${MARKETPLACE}/api/v1/webhooks?topic=order.created`);
    assert.equal(sent[0]?.headers.authorization, basic(ADMIN.key, ADMIN.secret));
  });

  it('encodes a secret beyond Latin-1', async () => {
    const { fetch, sent } = fakeFetch({ status: 200, body: { count: 3 } });
    await new AdminClient({ baseUrl: MARKETPLACE, key: 'ak_goodkarma', secret: 'Bûche-€-2026', fetch }).variants.count(4242);
    assert.equal(sent[0]?.headers.authorization, basic('ak_goodkarma', 'Bûche-€-2026'));
  });

  it('refuses to start without a key or a secret', () => {
    assert.throws(() => new AdminClient({ baseUrl: MARKETPLACE, key: 'ak_goodkarma', secret: '' }), /An API key and its secret are both needed/);
  });
});

describe('Partners API client', () => {
  it('lists the orders of one seller, under /api/partners/v1', async () => {
    const { fetch, sent } = fakeFetch({
      status: 200,
      body: { orders: [{ id: 9001, order_number: '2301FDSKFSDKL' }], pagination: { currentPage: 1, nextPage: false } },
    });
    const partners = new PartnersClient({ baseUrl: MARKETPLACE, ...SELLER, fetch });

    const page = await partners.orders.list({ status: ['accepted'] });

    assert.equal(page.data[0]?.order_number, '2301FDSKFSDKL');
    assert.equal(page.hasMore, false);
    assert.equal(sent[0]?.url, `${MARKETPLACE}/api/partners/v1/orders?status%5B%5D=accepted`);
    assert.equal(sent[0]?.headers.authorization, basic(SELLER.key, SELLER.secret));
  });

  it('goes through the seller\'s listings with the page size it is given', async () => {
    const { fetch, sent } = fakeFetch(listingsPage([5, 4], 1, true), listingsPage([3], 2, false));
    const partners = new PartnersClient({ baseUrl: MARKETPLACE, ...SELLER, fetch });

    const ids: number[] = [];
    for await (const listing of partners.listings.iterate({ limit: 2 })) {
      ids.push(listing.id!);
    }

    assert.deepEqual(ids, [5, 4, 3]);
    assert.equal(sent[1]?.url, `${MARKETPLACE}/api/partners/v1/listings?limit=2&page=2`);
  });
});

describe('Kreezalid client', () => {
  it('opens the admin and partners namespaces on the same marketplace, with their own credentials', async () => {
    const { fetch, sent } = fakeFetch(
      { status: 200, body: { users: [], pagination: { currentPage: 1, nextPage: false } } },
      { status: 200, body: { stores: [], pagination: { currentPage: 1, nextPage: false } } },
    );
    const kreezalid = new Kreezalid({ baseUrl: MARKETPLACE, admin: ADMIN, partners: SELLER, fetch, headers: { 'Accept-Language': 'fr' } });

    await kreezalid.admin.users.list();
    await kreezalid.partners.stores.list();

    assert.equal(sent[0]?.url, `${MARKETPLACE}/api/v1/users`);
    assert.equal(sent[0]?.headers.authorization, basic(ADMIN.key, ADMIN.secret));
    assert.equal(sent[0]?.headers['accept-language'], 'fr');
    assert.equal(sent[1]?.url, `${MARKETPLACE}/api/partners/v1/stores`);
    assert.equal(sent[1]?.headers.authorization, basic(SELLER.key, SELLER.secret));
  });

  it('says which option a namespace needs when it was not given', () => {
    const kreezalid = new Kreezalid({ baseUrl: MARKETPLACE });
    assert.throws(() => kreezalid.admin, /admin namespace needs an administrator's key and secret/);
    assert.throws(() => kreezalid.partners, /partners namespace needs a seller's key and secret/);
  });
});

describe('in a browser', () => {
  const scope = globalThis as { window?: unknown; document?: unknown };

  afterEach(() => {
    delete scope.window;
    delete scope.document;
  });

  function openPage(): void {
    scope.window = {};
    scope.document = {};
  }

  it('refuses the Admin and Partners clients, and says why', () => {
    openPage();
    assert.throws(() => new AdminClient({ baseUrl: MARKETPLACE, ...ADMIN }), (error: unknown) => {
      assert.ok(error instanceof BrowserNotAllowedError);
      assert.match(error.message, /administrator's key and secret, which anyone who opens this page could read\. Call it from a server/);
      return true;
    });
    assert.throws(() => new PartnersClient({ baseUrl: MARKETPLACE, ...SELLER }), BrowserNotAllowedError);
    assert.throws(() => new Kreezalid({ baseUrl: MARKETPLACE, partners: SELLER }), BrowserNotAllowedError);
  });

  it('keeps the Front API, which is made for it', () => {
    openPage();
    const kreezalid = new Kreezalid({ baseUrl: MARKETPLACE });
    assert.ok(kreezalid.front);
  });
});
