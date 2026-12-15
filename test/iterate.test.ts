import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { NotFoundError } from '../src/core/errors.ts';
import { type Page, iterate } from '../src/core/operation.ts';

function pageOf<T>(data: T[], currentPage: number, nextPage: boolean): Page<T, { currentPage: number; nextPage: boolean }> {
  return { data, pagination: { currentPage, nextPage }, hasMore: nextPage };
}

async function collect<T>(items: AsyncIterable<T>): Promise<T[]> {
  const all: T[] = [];
  for await (const item of items) {
    all.push(item);
  }
  return all;
}

describe('iterate()', () => {
  it('reads page after page until the last one', async () => {
    const asked: number[] = [];
    const pages = [
      pageOf([{ id: 30 }, { id: 29 }], 1, true),
      pageOf([{ id: 28 }, { id: 27 }], 2, true),
      pageOf([{ id: 26 }], 3, false),
    ];

    const ids = (await collect(iterate(async (page) => (asked.push(page), pages[page - 1]!)))).map((item) => item.id);

    assert.deepEqual(asked, [1, 2, 3]);
    assert.deepEqual(ids, [30, 29, 28, 27, 26]);
  });

  it('hands over an item once when an addition pushes it onto the next page', async () => {
    // Listing 31 arrives between the two requests: 29 slides from page 1 to page 2.
    const pages = [pageOf([{ id: 30 }, { id: 29 }], 1, true), pageOf([{ id: 29 }, { id: 28 }], 2, false)];

    const ids = (await collect(iterate(async (page) => pages[page - 1]!))).map((item) => item.id);

    assert.deepEqual(ids, [30, 29, 28]);
  });

  it('stops on an empty page, even one that announces another', async () => {
    const asked: number[] = [];
    const pages = [pageOf([{ id: 2 }], 1, true), pageOf([], 2, true)];

    await collect(iterate(async (page) => (asked.push(page), pages[page - 1]!)));

    assert.deepEqual(asked, [1, 2]);
  });

  it('stops when removals leave fewer pages than announced', async () => {
    const ids = await collect(
      iterate(async (page) => {
        if (page === 2) {
          throw new NotFoundError({ status: 404, code: 'not_found', message: 'Not found.' });
        }
        return pageOf([{ id: 12 }], 1, true);
      }),
    );

    assert.deepEqual(ids, [{ id: 12 }]);
  });

  it('lets a 404 on the first page through: the list itself does not exist', async () => {
    const items = iterate(async () => {
      throw new NotFoundError({ status: 404, code: 'not_found', message: 'No collection has this handle.' });
    });

    await assert.rejects(collect(items), NotFoundError);
  });

  it('refuses an API that answers another page than the one asked for', async () => {
    const items = iterate(async () => pageOf([{ id: 30 }], 1, true));

    await assert.rejects(collect(items), { code: 'unexpected_response', message: /Page 2 was asked for and page 1 came back/ });
  });

  it('asks for nothing until the first item is wanted', async () => {
    let calls = 0;
    const items = iterate(async () => (calls++, pageOf([{ id: 1 }], 1, false)));

    assert.equal(calls, 0);
    await items.next();
    assert.equal(calls, 1);
  });
});
