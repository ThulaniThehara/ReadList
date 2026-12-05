import type { BookSummary } from '../types';

// Appends a new page to the existing list and drops books we already have,
// so the infinite scroll never shows duplicates (Open Library can repeat items between pages).
export function mergeUniqueBooks(existing: BookSummary[], incoming: BookSummary[]): BookSummary[] {
  const seen = new Set(existing.map((book) => book.id));
  return [...existing, ...incoming.filter((book) => !seen.has(book.id))];
}
