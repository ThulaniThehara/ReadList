import type { BookSummary } from '../types';
import { mergeUniqueBooks } from '../utils/mergeBooks';

const book = (id: string, title = id): BookSummary => ({ id, title, authors: [] });

describe('mergeUniqueBooks', () => {
  it('appends new books and skips duplicates', () => {
    const existing = [book('/works/OL1W'), book('/works/OL2W')];
    const incoming = [book('/works/OL2W', 'Duplicate'), book('/works/OL3W')];

    const result = mergeUniqueBooks(existing, incoming);

    expect(result.map((b) => b.id)).toEqual(['/works/OL1W', '/works/OL2W', '/works/OL3W']);
    expect(result[1].title).toBe('/works/OL2W');
  });

  it('works with an empty existing list', () => {
    const incoming = [book('/works/OL1W')];
    expect(mergeUniqueBooks([], incoming)).toEqual(incoming);
  });

  it('returns the existing list when every incoming book is a duplicate', () => {
    const existing = [book('/works/OL1W')];
    expect(mergeUniqueBooks(existing, [book('/works/OL1W')])).toEqual(existing);
  });
});
