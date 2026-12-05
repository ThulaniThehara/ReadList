import { createSlice } from '@reduxjs/toolkit';

// Placeholder slice: user session state. Reducers/thunks arrive in the auth phase.
export interface AuthUser {
  id: number;
  username: string;
  firstName?: string;
  lastName?: string;
}

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
});

export default authSlice.reducer;
