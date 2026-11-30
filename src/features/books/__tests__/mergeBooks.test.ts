import { mergeBooks } from '../utils/mergeBooks';
import { Book } from '../types';

describe('mergeBooks deduplication logic', () => {
  it('combines two lists without creating duplicate entries', () => {
    const existing: Book[] = [
      { key: '/works/OL1W', title: 'Book One' },
      { key: '/works/OL2W', title: 'Book Two' },
    ];
    const incoming: Book[] = [
      { key: '/works/OL2W', title: 'Book Two Duplicate' },
      { key: '/works/OL3W', title: 'Book Three' },
    ];

    const result = mergeBooks(existing, incoming);

    expect(result).toHaveLength(3);
    expect(result.map((b) => b.key)).toEqual([
      '/works/OL1W',
      '/works/OL2W',
      '/works/OL3W',
    ]);
  });

  it('handles empty initial list', () => {
    const incoming: Book[] = [{ key: '/works/OL1W', title: 'Book One' }];
    expect(mergeBooks([], incoming)).toEqual(incoming);
  });
});
