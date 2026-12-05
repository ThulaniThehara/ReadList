export const DUMMYJSON_URL = 'https://dummyjson.com';
export const OPENLIBRARY_URL = 'https://openlibrary.org';
export const COVERS_URL = 'https://covers.openlibrary.org/b/id';
// Bigger pages mean fewer network round trips while scrolling.
export const PAGE_SIZE = 20;
export const DEFAULT_QUERY = 'subject:fiction';
// Start loading the next page when the user is this many screens away from the end,
// so new books are usually ready before they are scrolled into view.
export const END_REACHED_THRESHOLD = 2;
