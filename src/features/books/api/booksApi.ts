import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { OPENLIBRARY_URL, PAGE_SIZE } from '../../../shared/constants/config';
import type {
  BookDetails,
  RawSearchResponse,
  RawWork,
  SearchBooksArgs,
  SearchResult,
} from '../types';
import { mapSearchDoc, mapWorkToDetails } from '../utils/bookMapper';
import { mergeUniqueBooks } from '../utils/mergeBooks';

const SEARCH_FIELDS = 'key,title,author_name,first_publish_year,cover_i';

export const booksApi = createApi({
  reducerPath: 'booksApi',
  baseQuery: fetchBaseQuery({ baseUrl: OPENLIBRARY_URL }),
  endpoints: (builder) => ({
    // Infinite scroll: ONE cache entry per search text. Each new page is merged into it.
    searchBooks: builder.query<SearchResult, SearchBooksArgs>({
      query: ({ q, page }) =>
        `/search.json?q=${encodeURIComponent(q)}&page=${page}&limit=${PAGE_SIZE}&fields=${SEARCH_FIELDS}`,
      transformResponse: (response: RawSearchResponse, _meta, { page }) => {
        // Deduplicate every page (including page 1) in case Open Library repeats a work key.
        const books = mergeUniqueBooks([], response.docs.map(mapSearchDoc));
        return {
          books,
          numFound: response.numFound,
          page,
          hasMore: response.docs.length > 0 && books.length < response.numFound,
        };
      },
      // The page number is left out of the cache key, so all pages share one entry.
      serializeQueryArgs: ({ queryArgs }) => queryArgs.q,
      merge: (cache, incoming, { arg }) => {
        // Page 1 (first load, pull-to-refresh, new search) replaces the list cleanly.
        if (arg.page === 1) {
          return {
            ...incoming,
            books: mergeUniqueBooks([], incoming.books),
          };
        }
        const books = mergeUniqueBooks(cache.books, incoming.books);
        return {
          ...incoming,
          books,
          hasMore: incoming.hasMore && books.length < incoming.numFound,
        };
      },
      // Because the key ignores the page, ask RTK Query to fetch whenever the page changes.
      forceRefetch: ({ currentArg, previousArg }) => currentArg?.page !== previousArg?.page,
    }),

    // Work details plus a second call per author, because a work only stores author keys.
    getBookDetails: builder.query<BookDetails, string>({
      queryFn: async (bookId, _api, _extra, baseQuery) => {
        const workResult = await baseQuery(`${bookId}.json`);
        if (workResult.error) return { error: workResult.error };
        const work = workResult.data as RawWork;

        const names = await Promise.all(
          (work.authors ?? []).map(async ({ author }) => {
            const result = await baseQuery(`${author.key}.json`);
            return result.error ? null : (result.data as { name?: string }).name ?? null;
          }),
        );
        const authors = names.filter((name): name is string => Boolean(name));

        return { data: mapWorkToDetails(work, authors) };
      },
    }),
  }),
});

export const { useSearchBooksQuery, useGetBookDetailsQuery } = booksApi;
