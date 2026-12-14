import { configureStore } from '@reduxjs/toolkit';

import { authApi } from '../features/auth/api/authApi';
import { booksApi } from '../features/books/api/booksApi';
import { loadPersistedFavourites } from '../features/favourites/favouritesSlice';
import { loadPersistedTheme } from '../theme/themeSlice';
import { listenerMiddleware } from './listenerMiddleware';
import { rootReducer } from './rootReducer';

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .prepend(listenerMiddleware.middleware)
      .concat(authApi.middleware, booksApi.middleware),
});

// Hydrate saved favourites and appearance preference from AsyncStorage on app startup.
void store.dispatch(loadPersistedFavourites());
void store.dispatch(loadPersistedTheme());

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
