import { combineReducers } from '@reduxjs/toolkit';

import { authApi } from '../features/auth/api/authApi';
import authReducer from '../features/auth/authSlice';
import favouritesReducer from '../features/favourites/favouritesSlice';

// More RTK Query API reducers (books) get added here as they are created.
export const rootReducer = combineReducers({
  auth: authReducer,
  favourites: favouritesReducer,
  [authApi.reducerPath]: authApi.reducer,
});

export type RootReducer = typeof rootReducer;
