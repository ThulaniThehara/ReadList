import { combineReducers } from '@reduxjs/toolkit';

import authReducer from '../features/auth/authSlice';
import favouritesReducer from '../features/favourites/favouritesSlice';

// RTK Query API reducers get added here as each API slice is created.
export const rootReducer = combineReducers({
  auth: authReducer,
  favourites: favouritesReducer,
});

export type RootReducer = typeof rootReducer;
