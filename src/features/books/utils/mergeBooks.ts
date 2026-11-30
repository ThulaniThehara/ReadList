// Deduplication utility to merge paginated book lists without duplicates
import { Book } from '../types';

export function mergeBooks(existingBooks: Book[], newBooks: Book[]): Book[] {
  const existingKeys = new Set(existingBooks.map((b) => b.key));
  const uniqueIncoming = newBooks.filter((b) => !existingKeys.has(b.key));
  return [...existingBooks, ...uniqueIncoming];
}
