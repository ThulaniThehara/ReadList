export const DUMMYJSON_URL = 'https://dummyjson.com';
export const OPENLIBRARY_URL = 'https://openlibrary.org';
export const COVERS_URL = 'https://covers.openlibrary.org/b/id';
// Bigger pages mean fewer network round trips while scrolling.
export const PAGE_SIZE = 20;
export const DEFAULT_QUERY = 'subject:fiction';
// Start loading the next page 1.5 screens before the end so new books arrive smoothly
// before the user reaches the bottom, without firing prematurely on first render.
export const END_REACHED_THRESHOLD = 1.5;
