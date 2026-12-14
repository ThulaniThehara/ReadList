import type { BookSummary } from '../types';

// Appends a new page to the existing list and drops any duplicate ids — both across
// pages and within the same incoming page (Open Library can repeat works inside a page).
export function mergeUniqueBooks(existing: BookSummary[], incoming: BookSummary[]): BookSummary[] {
  const seen = new Set(existing.map((book) => book.id));
  const uniqueIncoming: BookSummary[] = [];

  for (const book of incoming) {
    if (!seen.has(book.id)) {
      seen.add(book.id);
      uniqueIncoming.push(book);
    }
  }

  return [...existing, ...uniqueIncoming];
}
