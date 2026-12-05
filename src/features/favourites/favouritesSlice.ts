import { createAsyncThunk, createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { BookSummary } from '../books/types';
import { loadFavourites, type FavouriteItems } from './favouritesStorage';

// items is keyed by book id for O(1) lookups. Each value is a small snapshot (title, authors,
// cover, year), so the Favourites tab can render instantly and offline without refetching.
export interface FavouritesState {
  items: FavouriteItems;
  // false until the saved favourites have been read from storage on app start.
  hydrated: boolean;
}

const initialState: FavouritesState = {
  items: {},
  hydrated: false,
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    // Add the book if it is not saved yet, otherwise remove it.
    toggleFavourite(state, action: PayloadAction<BookSummary>) {
      const book = action.payload;
      if (state.items[book.id]) delete state.items[book.id];
      else state.items[book.id] = book;
    },
    removeFavourite(state, action: PayloadAction<string>) {
      delete state.items[action.payload];
    },
    // Merge instead of replace, so a heart tapped before storage finished loading is kept.
    hydrateFavourites(state, action: PayloadAction<FavouriteItems>) {
      state.items = { ...action.payload, ...state.items };
      state.hydrated = true;
    },
  },
});

export const { toggleFavourite, removeFavourite, hydrateFavourites } = favouritesSlice.actions;
export default favouritesSlice.reducer;

// Reads storage once at startup and loads the result into Redux.
export const loadPersistedFavourites = createAsyncThunk<void, void>(
  'favourites/loadPersisted',
  async (_, { dispatch }) => {
    dispatch(hydrateFavourites(await loadFavourites()));
  },
);

type WithFavourites = { favourites: FavouritesState };

export const selectIsFavourite = (state: WithFavourites, bookId: string): boolean =>
  Boolean(state.favourites.items[bookId]);

export const selectFavouriteBooks = createSelector(
  (state: WithFavourites) => state.favourites.items,
  (items): BookSummary[] => Object.values(items),
);
