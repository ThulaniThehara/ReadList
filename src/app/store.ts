import { configureStore } from '@reduxjs/toolkit';

import { authApi } from '../features/auth/api/authApi';
import { booksApi } from '../features/books/api/booksApi';
import { loadPersistedFavourites } from '../features/favourites/favouritesSlice';
import { listenerMiddleware } from './listenerMiddleware';
import { rootReducer } from './rootReducer';

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .prepend(listenerMiddleware.middleware)
      .concat(authApi.middleware, booksApi.middleware),
});

// Load saved favourites from AsyncStorage once, as soon as the app starts.
void store.dispatch(loadPersistedFavourites());

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
