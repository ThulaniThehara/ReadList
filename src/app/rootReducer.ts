import { combineReducers } from '@reduxjs/toolkit';

import { authApi } from '../features/auth/api/authApi';
import authReducer from '../features/auth/authSlice';
import { booksApi } from '../features/books/api/booksApi';
import favouritesReducer from '../features/favourites/favouritesSlice';
import themeReducer from '../theme/themeSlice';

// RTK Query API reducers (auth and books) plus client slices (auth, favourites, theme).
export const rootReducer = combineReducers({
  auth: authReducer,
  favourites: favouritesReducer,
  theme: themeReducer,
  [authApi.reducerPath]: authApi.reducer,
  [booksApi.reducerPath]: booksApi.reducer,
});
