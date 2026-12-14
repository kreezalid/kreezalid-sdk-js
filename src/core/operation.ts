import { KreezalidError } from './errors.ts';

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

function unexpected(message: string, body: unknown): KreezalidError {
  return new KreezalidError({ status: 200, code: 'unexpected_response', message, body });
}
