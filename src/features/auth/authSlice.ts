import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { authApi } from './api/authApi';
import { clearToken, getToken, saveToken } from './secureTokenStorage';
import type { AuthStatus, AuthUser } from './types';

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
  status: AuthStatus;
}

// Starts as loading because we try to restore a saved session on launch.
const initialState: AuthState = {
  user: null,
  token: null,
  status: 'loading',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ user: AuthUser; token: string }>) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.status = 'authenticated';
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.status = 'unauthenticated';
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;

// Save the token securely, then update Redux (which flips navigation to Main).
export const startSession = createAsyncThunk<void, { user: AuthUser; token: string }>(
  'auth/startSession',
  async (credentials, { dispatch }) => {
    await saveToken(credentials.token);
    dispatch(setCredentials(credentials));
  },
);

// Logout clears the secure token and the Redux session.
export const endSession = createAsyncThunk<void, void>(
  'auth/endSession',
  async (_, { dispatch }) => {
    await clearToken();
    dispatch(logout());
  },
);

// On launch: read the stored token, verify it with /auth/me, otherwise clear it.
export const restoreSession = createAsyncThunk<void, void>(
  'auth/restoreSession',
  async (_, { dispatch }) => {
    const token = await getToken();
    if (!token) {
      dispatch(logout());
      return;
    }
    const request = dispatch(authApi.endpoints.getMe.initiate(token));
    try {
      const user = await request.unwrap();
      dispatch(setCredentials({ user, token }));
    } catch {
      await clearToken();
      dispatch(logout());
    } finally {
      request.unsubscribe();
    }
  },
);
