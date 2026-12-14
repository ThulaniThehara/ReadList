// App models for books, plus the raw Open Library shapes they are mapped from.

// One row in the list (and in favourites). `id` is the Open Library work key, e.g. "/works/OL123W".
export interface BookSummary {
  id: string;
  title: string;
  authors: string[];
  firstPublishYear?: number;
  coverId?: number;
}

// One page of results; the infinite-scroll cache merges pages into one SearchResult.
export interface SearchResult {
  books: BookSummary[];
  numFound: number;
  page: number;
  hasMore: boolean;
}

export interface SearchBooksArgs {
  q: string;
  page: number;
}

export interface BookDetails {
  id: string;
  title: string;
  description?: string;
  subjects: string[];
  firstPublishDate?: string;
  coverId?: number;
  authors: string[];
}

// --- Raw Open Library responses ---
export interface RawSearchDoc {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
}

export interface RawSearchResponse {
  numFound: number;
  docs: RawSearchDoc[];
}

export interface RawWork {
  key: string;
  title: string;
  description?: string | { value: string };
  subjects?: string[];
  first_publish_date?: string;
  covers?: number[];
  authors?: { author: { key: string } }[];
}
