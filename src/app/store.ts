import { configureStore } from '@reduxjs/toolkit';

import { authApi } from '../features/auth/api/authApi';
import { rootReducer } from './rootReducer';

// RTK Query middleware for each API is appended here.
export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(authApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
