import { createSlice } from '@reduxjs/toolkit';

import type { Book } from '../books/types';

// Placeholder slice: saved books. Add/remove/persist logic arrives in the favourites phase.
export interface FavouritesState {
  items: Book[];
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
