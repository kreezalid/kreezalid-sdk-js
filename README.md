# Kreezalid SDK for TypeScript

TypeScript client for the Kreezalid Front API, for developers who build a storefront or a mobile app on a Kreezalid marketplace. Runs on Node.js 20 or later and in current browsers, with no runtime dependency beyond `fetch`.

Not published yet. The Admin and Partners APIs come next; the README of the first release will replace this one.

## Use it from this repository

```sh
npm --prefix packages/sdk/typescript ci
npm --prefix packages/sdk/typescript run build
```

Then add `"@kreezalid/sdk": "file:<path to packages/sdk/typescript>"` to the application's dependencies.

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

## Layout

| Path | Content |
|------|---------|
| `src/generated/` | Models and operations, generated from the OpenAPI specifications by `packages/sdk/generator`. Never edited by hand. |
| `src/core/` | Written by hand: requests and new attempts, errors, the member's token and where it is kept. |
| `src/index.ts`, `src/front.ts` | The two entry points, `@kreezalid/sdk` and `@kreezalid/sdk/front`. |

## Commands

| Command | Does |
|---------|------|
| `npm test` | Unit tests of the core, on simulated responses. |
| `npm run typecheck` | Type-checks the sources and the tests. |
| `npm run build` | Writes `dist/`, the JavaScript and type declarations an application imports. |
