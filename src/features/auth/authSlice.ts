import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { booksApi } from '../books/api/booksApi';
import { getErrorMessage } from '../../shared/utils/getErrorMessage';
import { authApi } from './api/authApi';
import {
  findLocalAccount,
  findLocalAccountById,
  parseLocalTokenId,
  toLocalToken,
} from './localAccounts';
import type { LoginFormValues } from './schemas';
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

// Sign in with an account registered in the app first, otherwise with DummyJSON.
export const signIn = createAsyncThunk<void, LoginFormValues, { rejectValue: string }>(
  'auth/signIn',
  async (values, { dispatch, rejectWithValue }) => {
    try {
      const local = await findLocalAccount(values.username, values.password);
      if (local) {
        const { id, username, firstName, lastName } = local;
        await dispatch(
          startSession({ user: { id, username, firstName, lastName }, token: toLocalToken(id) }),
        ).unwrap();
        return;
      }
      const { accessToken, id, username, firstName, lastName, email, image } = await dispatch(
        authApi.endpoints.login.initiate(values),
      ).unwrap();
      await dispatch(
        startSession({
          user: { id, username, firstName, lastName, email, image },
          token: accessToken,
        }),
      ).unwrap();
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Login failed'));
    }
  },
);

// Logout: clear the secure token, drop the cached book lists, then clear the Redux session.
// The root navigator then switches to the Auth flow by itself because the token is gone.
export const endSession = createAsyncThunk<void, void>(
  'auth/endSession',
  async (_, { dispatch }) => {
    await clearToken();
    dispatch(booksApi.util.resetApiState());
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
    const localId = parseLocalTokenId(token);
    if (localId !== null) {
      const account = await findLocalAccountById(localId);
      if (!account) {
        await clearToken();
        dispatch(logout());
        return;
      }
      const { id, username, firstName, lastName } = account;
      dispatch(setCredentials({ user: { id, username, firstName, lastName }, token }));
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
