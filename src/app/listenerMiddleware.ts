import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';

import {
  hydrateFavourites,
  removeFavourite,
  toggleFavourite,
  type FavouritesState,
} from '../features/favourites/favouritesSlice';
import { saveFavourites } from '../features/favourites/favouritesStorage';

export const listenerMiddleware = createListenerMiddleware();

// Persist favourites whenever they change. Nothing is written before the saved list has been
// loaded (hydrated), otherwise an early tap could overwrite storage with a partial list.
listenerMiddleware.startListening({
  matcher: isAnyOf(toggleFavourite, removeFavourite, hydrateFavourites),
  effect: async (_action, api) => {
    const { favourites } = api.getState() as { favourites: FavouritesState };
    if (!favourites.hydrated) return;
    await saveFavourites(favourites.items);
  },
});
