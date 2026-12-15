import { KreezalidError, NotFoundError } from './errors.ts';

// What the generated operations need from the hand-written core: a way to send a call,
// and helpers to read what comes back.

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/**
 * How a call uses the credentials of its API. `optional` sends them when there are
 * some; `none` never does, for the operations the API refuses to a signed-in member.
 */
export type OperationAuth = 'required' | 'optional' | 'none';

export interface Call {
  /** The operationId in the API's specification. */
  operation: string;
  method: HttpMethod;
  /** Relative to the API's base path, parameters already in place. */
  path: string;
  auth: OperationAuth;
  query?: object | undefined;
  body?: unknown;
}

export interface RequestOptions {
  /** Cancels the request, and any wait before a new attempt. */
  signal?: AbortSignal;
  /** Sent with this request only, over the client's own. */
  headers?: Record<string, string>;
}

export interface Caller {
  call(call: Call, options?: RequestOptions): Promise<unknown>;
}

/** One page of a list, as the API sends it. */
export interface Page<T, P = Record<string, unknown>> {
  data: T[];
  /** The API's paging information, unchanged. */
  pagination: P;
  /** Whether another page follows: request it with `page` set to the next number. */
  hasMore: boolean;
}

export function segment(value: string | number): string {
  return encodeURIComponent(String(value));
}

/**
 * The resource the API wrapped under its name (`{"listing": {...}}`). A body without
 * it breaks the API's contract: better an error here than `undefined` typed as a listing.
 */
export function field<T>(body: unknown, name: string): T {
  if (typeof body !== 'object' || body === null || !(name in body)) {
    throw unexpected(`The response has no \`${name}\` field.`, body);
  }
  return (body as Record<string, unknown>)[name] as T;
}

export function page<T, P>(body: unknown, name: string): Page<T, P> {
  const data = field<unknown>(body, name);
  if (!Array.isArray(data)) {
    throw unexpected(`The response's \`${name}\` field is not a list.`, body);
  }
  const pagination = (body as { pagination?: unknown }).pagination;
  const hasMore =
    typeof pagination === 'object' && pagination !== null && (pagination as { nextPage?: unknown }).nextPage === true;
  return { data: data as T[], pagination: (pagination ?? {}) as P, hasMore };
}

/**
 * Every item of a list, page after page from the first, one request per page.
 *
 * An item already handed over is not handed over again: the lists are sorted, most
 * often newest first, so an item added while they are read pushes the others down and
 * the next page starts with the last item of the previous one. An item removed meanwhile
 * does the opposite, and the one that moves up onto the page already read is missed:
 * no reading by pages can avoid that.
 */
export async function* iterate<T>(load: (page: number) => Promise<Page<T, unknown>>): AsyncGenerator<T, void, undefined> {
  const seen = new Set<string | number>();
  for (let number = 1; ; number++) {
    let current: Page<T, unknown>;
    try {
      current = await load(number);
    } catch (error) {
      // Items removed meanwhile can leave fewer pages than the previous one announced.
      if (number > 1 && error instanceof NotFoundError) {
        return;
      }
      throw error;
    }
    const served = (current.pagination as { currentPage?: unknown } | null | undefined)?.currentPage;
    if (typeof served === 'number' && served !== number) {
      // An API that ignores `page` would hand over its first page forever.
      throw unexpected(`Page ${number} was asked for and page ${served} came back.`, current.pagination);
    }
    for (const item of current.data) {
      const id = identifier(item);
      if (id !== undefined) {
        if (seen.has(id)) {
          continue;
        }
        seen.add(id);
      }
      yield item;
    }
    if (!current.hasMore || current.data.length === 0) {
      return;
    }
  }
}

function identifier(item: unknown): string | number | undefined {
  if (typeof item !== 'object' || item === null) {
    return undefined;
  }
  const id = (item as { id?: unknown }).id;
  return typeof id === 'number' || typeof id === 'string' ? id : undefined;
}

function unexpected(message: string, body: unknown): KreezalidError {
  return new KreezalidError({ status: 200, code: 'unexpected_response', message, body });
}
