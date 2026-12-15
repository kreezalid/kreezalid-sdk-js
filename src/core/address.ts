/**
 * The address of one API on a marketplace: its own address, or its custom domain,
 * followed by the API's base path. An address that already ends with it is kept.
 */
export function apiAddress(baseUrl: string, basePath: string): string {
  const base = baseUrl.trim().replace(/\/+$/, '');
  if (base !== '' && !/^https?:\/\/[^/]+/i.test(base)) {
    throw new TypeError(`baseUrl must be an http or https address, such as https://acme.mykreezalid.com; got "${baseUrl}".`);
  }
  return base.endsWith(basePath) ? base : `${base}${basePath}`;
}
