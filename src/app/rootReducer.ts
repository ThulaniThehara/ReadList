import { combineReducers } from '@reduxjs/toolkit';

import { authApi } from '../features/auth/api/authApi';
import { booksApi } from '../features/books/api/booksApi';
import authReducer from '../features/auth/authSlice';
import favouritesReducer from '../features/favourites/favouritesSlice';

// RTK Query API reducers (auth and books).
export const rootReducer = combineReducers({
  auth: authReducer,
  favourites: favouritesReducer,
  [authApi.reducerPath]: authApi.reducer,
  [booksApi.reducerPath]: booksApi.reducer,
});

export type RootReducer = typeof rootReducer;
