import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ApiError,
  AuthenticationError,
  ConnectionError,
  NotFoundError,
  PermissionError,
  RateLimitError,
  ValidationError,
} from '../src/core/errors.ts';
import { Transport, parseRetryAfter, queryString } from '../src/core/transport.ts';
import { fakeClock, fakeFetch, frontError } from './helpers.ts';

const BASE = 'https://goodkarma.mykreezalid.com/front_api/v1';

describe('requests', () => {
  it('sends JSON, and marks every write against cross-site forms', async () => {
    const { fetch, sent } = fakeFetch({ status: 200, body: { ok: true } }, { status: 201, body: { ok: true } });
    const transport = new Transport({ baseUrl: `${BASE}/`, fetch, headers: { 'Accept-Language': 'fr' } }, fakeClock());

    await transport.send({ method: 'GET', path: '/categories', query: { locale: 'fr', parent_id: 0 } });
    await transport.send({ method: 'POST', path: '/carts/abc/items', body: { listing_id: 4242, quantity: 1 } });

    assert.equal(sent[0]?.url, `${BASE}/categories?locale=fr&parent_id=0`);
    assert.equal(sent[0]?.headers.accept, 'application/json');
    assert.equal(sent[0]?.headers['accept-language'], 'fr');
    assert.equal(sent[0]?.headers['x-requested-with'], undefined);
    assert.equal(sent[0]?.headers['content-type'], undefined);
    assert.equal(sent[1]?.method, 'POST');
    assert.equal(sent[1]?.headers['content-type'], 'application/json');
    assert.equal(sent[1]?.headers['x-requested-with'], 'XMLHttpRequest');
    assert.deepEqual(sent[1]?.body, { listing_id: 4242, quantity: 1 });
  });

  it('writes a query the platform reads back', () => {
    assert.equal(
      queryString({ status: 'accepted', is_featured: true, tags: ['summer', 'bikes'], page: undefined, fields: null }),
      'status=accepted&is_featured=true&tags%5B%5D=summer&tags%5B%5D=bikes',
    );
    assert.equal(queryString({ 'no-confirmation-email': '1' }), 'no-confirmation-email=1');
  });

  it('sends an object of criteria as named keys', () => {
    assert.equal(
      queryString({ attributes: { brand: 'peugeot,renault', year: { min: 2015, max: undefined }, used: false } }),
      'attributes%5Bbrand%5D=peugeot%2Crenault&attributes%5Byear%5D%5Bmin%5D=2015&attributes%5Bused%5D=false',
    );
  });

  it('reads a 204 as no body', async () => {
    const { fetch } = fakeFetch({ status: 204 });
    const response = await new Transport({ baseUrl: BASE, fetch }, fakeClock()).send({ method: 'DELETE', path: '/auth/logout' });
    assert.equal(response.status, 204);
    assert.equal(response.body, undefined);
  });
});

describe('errors', () => {
  const send = async (...replies: Parameters<typeof fakeFetch>) => {
    const { fetch } = fakeFetch(...replies);
    return new Transport({ baseUrl: BASE, fetch }, fakeClock()).send({ method: 'GET', path: '/listings/4242' });
  };

  it('throws a ValidationError with the message of each refused field', async () => {
    const error = await send(
      frontError(422, 'validation_failed', 'Please enter a title.', {
        errors: [
          { field: 'title', code: '_required', message: 'Please enter a title.' },
          { field: 'attributes.color', code: 'unknown_option', message: 'Not an option.', value: 'Bleu', closest: 'Blue' },
        ],
      }),
    ).catch((caught: unknown) => caught);

    assert.ok(error instanceof ValidationError);
    assert.equal(error.status, 422);
    assert.equal(error.code, 'validation_failed');
    assert.equal(error.message, 'Please enter a title.');
    assert.deepEqual(error.fields, { title: 'Please enter a title.', 'attributes.color': 'Not an option.' });
    assert.equal(error.errors[1]?.closest, 'Blue');
  });

  it('throws one class per status, carrying the stable code of the body', async () => {
    const cases = [
      [frontError(401, 'invalid_token'), AuthenticationError, 'invalid_token'],
      [frontError(403, 'storefront_closed'), PermissionError, 'storefront_closed'],
      [frontError(404, 'not_found'), NotFoundError, 'not_found'],
      [frontError(400, 'bad_request'), ApiError, 'bad_request'],
      [frontError(500, 'server_error'), ApiError, 'server_error'],
    ] as const;
    for (const [reply, type, code] of cases) {
      const error = await send(reply).catch((caught: unknown) => caught);
      assert.ok(error instanceof type, `${type.name} for ${code}`);
      assert.equal((error as InstanceType<typeof type>).code, code);
    }
  });

  it('derives the code from the status when the body has none, as the Admin and Partners APIs answer', async () => {
    const error = await send({ status: 403, body: { code: 403, message: 'Permission denied, wrong credentials' } }).catch(
      (caught: unknown) => caught,
    );
    assert.ok(error instanceof PermissionError);
    assert.equal(error.code, 'forbidden');
    assert.equal(error.message, 'Permission denied, wrong credentials');
  });

  it('reads an error page that is not JSON', async () => {
    const error = await send({ status: 502, body: '<html><body>Bad gateway</body></html>' }).catch((caught: unknown) => caught);
    assert.ok(error instanceof ApiError);
    assert.equal(error.code, 'bad_gateway');
    assert.equal(error.message, '<html><body>Bad gateway</body></html>');
  });

  it('throws a ConnectionError when no response comes back', async () => {
    const error = await send(new TypeError('fetch failed')).catch((caught: unknown) => caught);
    assert.ok(error instanceof ConnectionError);
    assert.equal(error.status, 0);
    assert.equal(error.code, 'connection_failed');
    assert.ok(error.cause instanceof TypeError);
  });

  it('throws a ConnectionError with the code timeout when the API is too slow', async () => {
    const hanging = ((_input: unknown, init?: RequestInit) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(init.signal?.reason));
      })) as typeof fetch;
    const error = await new Transport({ baseUrl: BASE, fetch: hanging, timeout: 20 }, fakeClock())
      .send({ method: 'GET', path: '/categories' })
      .catch((caught: unknown) => caught);
    assert.ok(error instanceof ConnectionError);
    assert.equal(error.code, 'timeout');
  });

  it('lets the caller cancel a request', async () => {
    const controller = new AbortController();
    const { fetch } = fakeFetch(() => {
      controller.abort();
      throw new DOMException('This operation was aborted', 'AbortError');
    });
    const error = await new Transport({ baseUrl: BASE, fetch }, fakeClock())
      .send({ method: 'GET', path: '/categories' }, { signal: controller.signal })
      .catch((caught: unknown) => caught);
    assert.ok(error instanceof DOMException);
    assert.equal(error.name, 'AbortError');
  });
});

describe('new attempts', () => {
  it('tries again after a 503, and returns the success', async () => {
    const clock = fakeClock();
    const { fetch, sent } = fakeFetch(frontError(503, 'service_unavailable'), { status: 200, body: { categories: [] } });
    const response = await new Transport({ baseUrl: BASE, fetch }, clock).send({ method: 'GET', path: '/categories' });

    assert.equal(response.status, 200);
    assert.equal(sent.length, 2);
    assert.deepEqual(clock.waits, [1000]);
  });

  it('waits for Retry-After after a 429', async () => {
    const clock = fakeClock();
    const { fetch } = fakeFetch(
      { ...frontError(429, 'rate_limited'), headers: { 'Retry-After': '7' } },
      { status: 200, body: {} },
    );
    await new Transport({ baseUrl: BASE, fetch }, clock).send({ method: 'POST', path: '/carts' });
    assert.deepEqual(clock.waits, [7000]);
  });

  it('gives up after two new attempts', async () => {
    const clock = fakeClock();
    const { fetch, sent } = fakeFetch(frontError(503, 'service_unavailable'), frontError(503, 'service_unavailable'), frontError(503, 'service_unavailable'));
    const error = await new Transport({ baseUrl: BASE, fetch }, clock).send({ method: 'GET', path: '/categories' }).catch((caught: unknown) => caught);

    assert.ok(error instanceof ApiError);
    assert.equal(error.status, 503);
    assert.equal(sent.length, 3);
    assert.deepEqual(clock.waits, [1000, 2000]);
  });

  it('does not wait for a Retry-After longer than the limit', async () => {
    const clock = fakeClock();
    const { fetch, sent } = fakeFetch({ ...frontError(429, 'rate_limited'), headers: { 'Retry-After': '86400' } });
    const error = await new Transport({ baseUrl: BASE, fetch }, clock).send({ method: 'GET', path: '/categories' }).catch((caught: unknown) => caught);

    assert.ok(error instanceof RateLimitError);
    assert.equal(error.retryAfter, 86400);
    assert.equal(sent.length, 1);
    assert.deepEqual(clock.waits, []);
  });

  it('never tries again after another error, so a refused write is not sent twice', async () => {
    const { fetch, sent } = fakeFetch(frontError(500, 'server_error'));
    await new Transport({ baseUrl: BASE, fetch }, fakeClock()).send({ method: 'POST', path: '/carts' }).catch(() => undefined);
    assert.equal(sent.length, 1);
  });

  it('can be turned off', async () => {
    const { fetch, sent } = fakeFetch(frontError(503, 'service_unavailable'));
    await new Transport({ baseUrl: BASE, fetch, retry: false }, fakeClock()).send({ method: 'GET', path: '/categories' }).catch(() => undefined);
    assert.equal(sent.length, 1);
  });

  it('reads Retry-After in seconds or as a date', () => {
    const now = Date.parse('2026-12-16T10:00:00Z');
    assert.equal(parseRetryAfter('120', now), 120);
    assert.equal(parseRetryAfter('Wed, 16 Dec 2026 10:00:30 GMT', now), 30);
    assert.equal(parseRetryAfter(null, now), null);
    assert.equal(parseRetryAfter('soon', now), null);
  });
});
