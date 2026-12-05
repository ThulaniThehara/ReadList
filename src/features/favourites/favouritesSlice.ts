import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { BookSummary } from '../books/types';

// Saved books. Persistence across restarts is added in the favourites phase.
export interface FavouritesState {
  items: BookSummary[];
}

const initialState: FavouritesState = {
  items: [],
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    // Add the book if it is not saved yet, otherwise remove it.
    toggleFavourite(state, action: PayloadAction<BookSummary>) {
      const index = state.items.findIndex((book) => book.id === action.payload.id);
      if (index === -1) state.items.push(action.payload);
      else state.items.splice(index, 1);
    },
  },
});

export const { toggleFavourite } = favouritesSlice.actions;

type WithFavourites = { favourites: FavouritesState };
export const selectIsFavourite = (state: WithFavourites, bookId: string): boolean =>
  state.favourites.items.some((book) => book.id === bookId);

export default favouritesSlice.reducer;
