import { createSlice } from '@reduxjs/toolkit';

import type { BookSummary } from '../books/types';

// Placeholder slice: saved books. Add/remove/persist logic arrives in the favourites phase.
export interface FavouritesState {
  items: BookSummary[];
}

const initialState: FavouritesState = {
  items: [],
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {},
});

export default favouritesSlice.reducer;
