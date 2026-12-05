import { configureStore } from '@reduxjs/toolkit';

import { rootReducer } from './rootReducer';

// RTK Query middleware gets appended to getDefaultMiddleware() as APIs are added.
export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
