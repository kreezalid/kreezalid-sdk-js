// Every failed call throws a KreezalidError. A program reads `code`, stable across
// versions; `message` is written for a person and may change.

export interface KreezalidErrorInit {
  status: number;
  code: string;
  message: string;
  body?: unknown;
  headers?: Headers;
  cause?: unknown;
}

export class KreezalidError extends Error {
  /** The HTTP status, or 0 when no response came back. */
  readonly status: number;
  /** Stable code of the error, such as `invalid_token` or `validation_failed`. */
  readonly code: string;
  /** The response body as received, for what the error does not carry. */
  readonly body: unknown;
  readonly headers: Headers | undefined;

  constructor(init: KreezalidErrorInit) {
    super(init.message, init.cause === undefined ? undefined : { cause: init.cause });
    this.name = new.target.name;
    this.status = init.status;
    this.code = init.code;
    this.body = init.body;
    this.headers = init.headers;
  }
}

/** One field the API refused, on a 422. */
export interface FieldError {
  /** The field, dotted when nested: `attributes.color`. */
  field: string;
  code: string;
  message: string;
  [key: string]: unknown;
}

/** 422: the request was understood and refused, nothing saved. */
export class ValidationError extends KreezalidError {
  /** The message of each refused field, by field. */
  readonly fields: Record<string, string>;
  /** Each refused field, with its code and, for an attribute value, the closest option. */
  readonly errors: FieldError[];

  constructor(init: KreezalidErrorInit) {
    super(init);
    this.errors = fieldErrors(init.body);
    this.fields = {};
    for (const error of this.errors) {
      this.fields[error.field] ??= error.message;
    }
  }
}

/** 401: no credentials where the operation needs them, or credentials refused. */
export class AuthenticationError extends KreezalidError {}

/** 403: the credentials are valid but do not allow this operation. */
export class PermissionError extends KreezalidError {}

/** 404: nothing at this address, or something that belongs to someone else. */
export class NotFoundError extends KreezalidError {}

/** 429: too many requests. */
export class RateLimitError extends KreezalidError {
  /** Seconds to wait before the next request, when the API said; null when it did not, or when a browser hid the header. */
  readonly retryAfter: number | null;

  constructor(init: KreezalidErrorInit & { retryAfter: number | null }) {
    super(init);
    this.retryAfter = init.retryAfter;
  }
}

/** Any other failed response: 400, 405, 413, 5xx. */
export class ApiError extends KreezalidError {}

/** No response: the network failed, or the request timed out (`code` `timeout`). */
export class ConnectionError extends KreezalidError {}

const CODES: Record<number, string> = {
  400: 'bad_request',
  401: 'invalid_token',
  403: 'forbidden',
  404: 'not_found',
  405: 'method_not_allowed',
  409: 'conflict',
  413: 'payload_too_large',
  422: 'validation_failed',
  429: 'rate_limited',
  500: 'server_error',
  501: 'not_implemented',
  502: 'bad_gateway',
  503: 'service_unavailable',
  504: 'gateway_timeout',
};

/**
 * The error for a failed response. The Front API names its error in `error`; the Admin
 * and Partners APIs only repeat the status, so the code is derived from it there.
 */
export function errorFromResponse(status: number, headers: Headers, body: unknown, retryAfter: number | null): KreezalidError {
  const fields = typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : {};
  const code = typeof fields.error === 'string' && fields.error !== '' ? fields.error : (CODES[status] ?? `http_${status}`);
  const message =
    typeof fields.message === 'string' && fields.message !== ''
      ? fields.message
      : typeof body === 'string' && body.trim() !== '' && body.length <= 200
        ? body.trim()
        : `The API answered ${status}.`;
  const init = { status, code, message, body, headers };

  switch (status) {
    case 401:
      return new AuthenticationError(init);
    case 403:
      return new PermissionError(init);
    case 404:
      return new NotFoundError(init);
    case 422:
      return new ValidationError(init);
    case 429:
      return new RateLimitError({ ...init, retryAfter });
    default:
      return new ApiError(init);
  }
}

/**
 * The refused fields of a 422. The Admin and Partners APIs name a refused attribute
 * value by its attribute (`{attribute: "brand", value, closest}`): it becomes the field
 * `attributes.brand`, as the Front API names it.
 */
function fieldErrors(body: unknown): FieldError[] {
  const errors = typeof body === 'object' && body !== null ? (body as { errors?: unknown }).errors : undefined;
  if (!Array.isArray(errors)) {
    return [];
  }
  const read: FieldError[] = [];
  for (const error of errors) {
    if (typeof error !== 'object' || error === null || typeof (error as FieldError).message !== 'string') {
      continue;
    }
    const entry = error as Record<string, unknown>;
    if (typeof entry.field === 'string') {
      read.push({ ...entry, code: typeof entry.code === 'string' ? entry.code : 'invalid' } as FieldError);
    } else if (typeof entry.attribute === 'string') {
      read.push({ ...entry, field: `attributes.${entry.attribute}`, code: typeof entry.code === 'string' ? entry.code : 'invalid' } as FieldError);
    }
  }
  return read;
}

/**
 * The Admin or Partners client was built in a browser. Both act with a key and a
 * secret that anyone who opens the page could read: call them from a server.
 */
export class BrowserNotAllowedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'BrowserNotAllowedError';
  }
}
