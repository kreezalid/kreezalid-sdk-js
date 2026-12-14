import type { Clock } from '../src/core/transport.ts';

export interface Sent {
  url: string;
  method: string;
  headers: Record<string, string>;
  body: unknown;
}

export type Reply = { status: number; body?: unknown; headers?: Record<string, string> } | Error;

/**
 * A `fetch` that answers from a list, in order, and keeps what it was sent. A reply
 * may be a function, to answer from the request.
 */
export function fakeFetch(...replies: (Reply | ((sent: Sent) => Reply))[]): { fetch: typeof fetch; sent: Sent[] } {
  const sent: Sent[] = [];
  const queue = [...replies];
  const fetch = async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
    const headers = Object.fromEntries(new Headers(init?.headers).entries());
    const request: Sent = {
      url: String(input),
      method: init?.method ?? 'GET',
      headers,
      body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
    };
    sent.push(request);
    const next = queue.shift();
    if (next === undefined) {
      throw new Error(`No reply left for ${request.method} ${request.url}`);
    }
    const reply = typeof next === 'function' ? next(request) : next;
    if (reply instanceof Error) {
      throw reply;
    }
    const isText = typeof reply.body === 'string';
    return new Response(reply.body === undefined ? null : isText ? (reply.body as string) : JSON.stringify(reply.body), {
      status: reply.status,
      headers: { 'Content-Type': isText ? 'text/html' : 'application/json', ...reply.headers },
    });
  };
  return { fetch: fetch as typeof globalThis.fetch, sent };
}

/** A clock that never waits, and says how long it was asked to. */
export function fakeClock(): Clock & { waits: number[] } {
  const waits: number[] = [];
  return {
    waits,
    sleep: async (milliseconds, signal) => {
      if (signal?.aborted) {
        throw signal.reason;
      }
      waits.push(milliseconds);
    },
    random: () => 0.5,
  };
}

export function frontError(
  status: number,
  error: string,
  message = 'Refused.',
  extra: Record<string, unknown> = {},
): Exclude<Reply, Error> {
  return { status, body: { code: status, status: 'error', message, error, ...extra } };
}
