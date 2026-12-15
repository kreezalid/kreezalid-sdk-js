import { FrontClient, type FrontOptions } from './front-client.ts';
import { AdminClient, type KeyAndSecret, PartnersClient } from './key-clients.ts';

export interface KreezalidOptions extends FrontOptions {
  /** An administrator's API key and secret, for `admin`. Never in a browser. */
  admin?: KeyAndSecret;
  /** A seller's API key and secret, for `partners`. Never in a browser. */
  partners?: KeyAndSecret;
}

/** One client per marketplace, with a namespace per API. */
export class Kreezalid {
  readonly front: FrontClient;
  readonly #admin: AdminClient | undefined;
  readonly #partners: PartnersClient | undefined;

  constructor(options: KreezalidOptions) {
    const { admin, partners, ...front } = options;
    const connection = {
      baseUrl: options.baseUrl,
      fetch: options.fetch,
      retry: options.retry,
      timeout: options.timeout,
      headers: options.headers,
    };
    this.front = new FrontClient(front);
    this.#admin = admin === undefined ? undefined : new AdminClient({ ...connection, ...admin });
    this.#partners = partners === undefined ? undefined : new PartnersClient({ ...connection, ...partners });
  }

  /** The Admin API. Needs the `admin` option. */
  get admin(): AdminClient {
    if (this.#admin === undefined) {
      throw new TypeError('The admin namespace needs an administrator\'s key and secret: new Kreezalid({ baseUrl, admin: { key, secret } }).');
    }
    return this.#admin;
  }

  /** The Partners API. Needs the `partners` option. */
  get partners(): PartnersClient {
    if (this.#partners === undefined) {
      throw new TypeError('The partners namespace needs a seller\'s key and secret: new Kreezalid({ baseUrl, partners: { key, secret } }).');
    }
    return this.#partners;
  }
}
