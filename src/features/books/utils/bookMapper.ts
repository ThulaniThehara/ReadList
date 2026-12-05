import type { BookDetails, BookSummary, RawSearchDoc, RawWork } from '../types';

export const mapSearchDoc = (doc: RawSearchDoc): BookSummary => ({
  id: doc.key,
  title: doc.title,
  authors: doc.author_name ?? [],
  firstPublishYear: doc.first_publish_year,
  coverId: doc.cover_i,
});

// Open Library returns the description either as a string or as { value: string }.
export const normalizeDescription = (
  description: string | { value: string } | undefined,
): string | undefined => {
  const text = typeof description === 'string' ? description : description?.value;
  const trimmed = text?.trim();
  return trimmed ? trimmed : undefined;
};

export const mapWorkToDetails = (work: RawWork, authors: string[]): BookDetails => ({
  id: work.key,
  title: work.title,
  description: normalizeDescription(work.description),
  subjects: work.subjects ?? [],
  firstPublishDate: work.first_publish_date,
  // Open Library uses -1 as a "no cover" marker inside the covers array.
  coverId: work.covers?.find((id) => id > 0),
  authors,
});

// Open Library dates vary ("1965", "September 1996", "1996-09-01"), so just find the 4-digit year.
const extractYear = (date: string | undefined): number | undefined => {
  const match = date?.match(/\b(\d{4})\b/);
  return match ? Number(match[1]) : undefined;
};

// The Details screen only has BookDetails, but favourites store a BookSummary snapshot.
export const detailsToSummary = (details: BookDetails): BookSummary => ({
  id: details.id,
  title: details.title,
  authors: details.authors,
  firstPublishYear: extractYear(details.firstPublishDate),
  coverId: details.coverId,
});
