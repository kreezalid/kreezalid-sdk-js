# Kreezalid SDK for TypeScript

TypeScript client for the Kreezalid Front, Admin and Partners APIs, for developers who build a storefront, a mobile app or an integration on a Kreezalid marketplace. Runs on Node.js 20 or later and, for the Front API, in current browsers, with no runtime dependency beyond `fetch`.

Not published yet; the README of the first release will replace this one.

## Use it from this repository

```sh
npm --prefix packages/sdk/typescript ci
npm --prefix packages/sdk/typescript run build
```

Then add `"@kreezalid/sdk": "file:<path to packages/sdk/typescript>"` to the application's dependencies.

A member of the marketplace, with the Front API:

```ts
import { Kreezalid } from '@kreezalid/sdk';

const kreezalid = new Kreezalid({ baseUrl: 'https://goodkarma.mykreezalid.com' });

await kreezalid.front.auth.login({
  email: 'claire.martin@example.com',
  password: process.env.KREEZALID_MEMBER_PASSWORD!,
});

const page = await kreezalid.front.orders.list({ limit: 3 });
for (const order of page.data) {
  console.log(order.order_number, order.status, order.amount, order.currency);
}
```

The marketplace itself, with the Admin API, and one seller, with the Partners API. Both take the API key and secret from the back office, and refuse to run in a browser, where anyone could read them:

```ts
const kreezalid = new Kreezalid({
  baseUrl: 'https://goodkarma.mykreezalid.com',
  admin: { key: process.env.KREEZALID_ADMIN_KEY!, secret: process.env.KREEZALID_ADMIN_SECRET! },
  partners: { key: process.env.KREEZALID_SELLER_KEY!, secret: process.env.KREEZALID_SELLER_SECRET! },
});

for await (const listing of kreezalid.admin.listings.iterate({ status: 'published' })) {
  console.log(listing.id, listing.title);
}

const orders = await kreezalid.partners.orders.list({ status: ['accepted'] });
```

`list()` reads one page; `iterate()` reads them all, one request per page, and hands over each item once.

A storefront rendered on a server, with one client per incoming request. The member's tokens live in an `httpOnly` cookie that the page's scripts cannot read; an expired access token is renewed with the refresh token, once, and the call sent again:

```ts
import { FrontClient, cookieStore } from '@kreezalid/sdk/front';

const front = new FrontClient({
  baseUrl: 'https://goodkarma.mykreezalid.com',
  storefrontKey: process.env.KREEZALID_STOREFRONT_KEY,   // public: identifies your front
  serverSecret: process.env.KREEZALID_SERVER_SECRET,     // server only: refused in a browser
  visitorIp: request.ip,                                 // believed with the secret only
  tokenStore: cookieStore(request, response),
  onSessionExpired: () => redirectToSignIn(),
});
```

Several requests of one page renew the same expired token at once: the API accepts a refresh token sent again within 30 seconds, so none of them signs the member out.

A page rendered on the server often cannot set a cookie (React Server Components): renew before the access token expires, where the response can carry the cookie, such as a middleware:

```ts
const expiresAt = await front.sessionExpiresAt();
if (expiresAt !== null && expiresAt - Date.now() / 1000 < 120) {
  await front.renewSession(); // false when the refresh token was refused: the member signs in again
}
```

## Layout

| Path | Content |
|------|---------|
| `src/generated/` | Models and operations, generated from the OpenAPI specifications by `packages/sdk/generator`. Never edited by hand. |
| `src/core/` | Written by hand: requests and new attempts, errors, pages, the member's token and where it is kept, the key and secret of the Admin and Partners APIs. |
| `src/index.ts`, `src/front.ts` | The two entry points: `@kreezalid/sdk`, and `@kreezalid/sdk/front` for a browser bundle that must not carry the Admin and Partners clients. |

## Commands

| Command | Does |
|---------|------|
| `npm test` | Unit tests of the core, on simulated responses. |
| `npm run typecheck` | Type-checks the sources and the tests. |
| `npm run build` | Writes `dist/`, the JavaScript and type declarations an application imports. |
