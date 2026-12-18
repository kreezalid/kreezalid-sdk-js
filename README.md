<img src="https://raw.githubusercontent.com/kreezalid/kreezalid-sdk-js/main/.github/kreezalid-logo.png" alt="Kreezalid" width="340">

# Kreezalid SDK for TypeScript

TypeScript client for the Kreezalid Front, Admin and Partners APIs, for developers who build a storefront, a mobile app or an integration on a Kreezalid marketplace. Runs on Node.js 20 or later and, for the Front API, in current browsers, with no runtime dependency beyond `fetch`.

## Install

```sh
npm install @kreezalid/sdk
```

## First call

Sign a member in, then list their latest orders:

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
// 2301FDSKFSDKL accepted 129.90 EUR
```

Amounts are strings, as the API sends them (`"129.90"`): convert them where you calculate.

## The three APIs

One client, one namespace per API.

| Namespace | Acts as | Credentials | Runs in |
|-----------|---------|-------------|---------|
| `front` | A member of the marketplace, buyer or seller | Email and password, exchanged for an access token | Browser and server |
| `admin` | The marketplace | An administrator's API key and secret | Server only |
| `partners` | One seller, to connect an ERP or a PIM | The API key and secret of the seller's account | Server only |

```ts
const kreezalid = new Kreezalid({
  baseUrl: 'https://goodkarma.mykreezalid.com',
  admin: { key: process.env.KREEZALID_ADMIN_KEY!, secret: process.env.KREEZALID_ADMIN_SECRET! },
  partners: { key: process.env.KREEZALID_SELLER_KEY!, secret: process.env.KREEZALID_SELLER_SECRET! },
});

const listing = await kreezalid.admin.listings.get(4242);
const orders = await kreezalid.partners.orders.list({ status: ['accepted'] });
```

`admin` and `partners` throw `BrowserNotAllowedError` when created in a browser: their credentials open the whole marketplace or a seller's account and must stay on a server. In a browser bundle, import the Front client alone:

```ts
import { FrontClient } from '@kreezalid/sdk/front';

const front = new FrontClient({ baseUrl: 'https://goodkarma.mykreezalid.com', tokenStore: 'localStorage' });
```

A marketplace with its own domain is called on that domain.

Each API describes its resources in its own way, so a type belongs to its API: `Front.Listing`, `Admin.Listing` and `Partners.Listing` are three types, as are `Order`, `User` and the variants: `Front.ListingVariant`, `Admin.Variant` and `Partners.Variant`. Types the APIs write identically, such as `Pagination`, are shared.

```ts
import type { Admin, Front } from '@kreezalid/sdk';
```

## Front API sessions

| `tokenStore` | Use |
|--------------|-----|
| `'memory'` | Default. Scripts, tests, short-lived processes. |
| `'localStorage'` | Single-page apps. |
| `cookieStore(request, response)` | Server rendering. The token lives in an `httpOnly` cookie. |
| `{ get, set, clear }` | Any other storage, such as the Keychain of a React Native app. |

A sign-in gives an access token, valid for one hour, and a refresh token. When the API refuses the access token, the SDK renews it with the refresh token, once, and sends the call again. When the refresh token is refused too, the call throws `AuthenticationError`, the tokens are cleared and `onSessionExpired` runs, so you can send the member back to the sign-in page.

A storefront rendered on a server creates one client per incoming request. The member's tokens live in an `httpOnly` cookie that the page's scripts cannot read:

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

## Pagination

`list()` reads one page. `iterate()` reads them all, one request per page, and hands over each item once:

```ts
for await (const listing of kreezalid.admin.listings.iterate({ status: 'published' })) {
  console.log(listing.id, listing.title);
}
```

## Errors

A call the API refuses throws a subclass of `KreezalidError`, with `status`, a stable `code` to test in your code, and a `message` written for a person.

| Class | Status | Extra |
|-------|--------|-------|
| `ValidationError` | 422 | `fields`: the message of each refused field; `errors`: each field with its code |
| `AuthenticationError` | 401 | — |
| `PermissionError` | 403 | — |
| `NotFoundError` | 404 | — |
| `RateLimitError` | 429 | `retryAfter`, in seconds |
| `ApiError` | other | — |
| `ConnectionError` | 0 | No response: network error or timeout (30 seconds by default). |

A 429 or a 503 is tried again twice, after the `Retry-After` the API sends, up to 60 seconds; a longer wait throws at once. Other requests are never sent twice, so a failed `POST` does not create two orders.

Some writes of the Admin and Partners APIs answer `200` with `{"success": false, "message": "..."}` when they refuse a change. The SDK returns that body as it is, without throwing: read `success` after those calls.

## Endpoints not wrapped yet

```ts
const answer = await kreezalid.front.request('GET', '/categories', { query: { locale: 'fr' } });
```

## How the SDK follows the API

The types and operations are generated from the OpenAPI specifications of the three APIs. Authentication, retries, pagination and errors are written by hand. A new version is released after each platform release that changes an API, never before, so a version does not call an operation the API does not have yet.

Before 1.0.0, an added operation, field or type is a patch version, which `^0.1.0` installs. A change that breaks existing code is a minor version, chosen by the team, and the [CHANGELOG](CHANGELOG.md) says what to change in your code. From 1.0.0 on, additions are minor versions and breaking changes major ones.

## Documentation

- [Front API](https://developers.kreezalid.com/apis/front-api/), [Admin API](https://developers.kreezalid.com/apis/admin-api/), [Partners API](https://developers.kreezalid.com/apis/partners-api/)

## Contributing

Issues and pull requests are welcome. The SDK is generated in Kreezalid's main repository and mirrored here: a fix to a generated file goes into the generator, and the team carries a merged pull request over, with you as its author.

## License

MIT. See [LICENSE](LICENSE).
