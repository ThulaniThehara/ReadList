import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { ThemeMode } from './theme';
import { loadThemeMode } from './themeStorage';

export interface ThemeState {
  mode: ThemeMode;
  hydrated: boolean;
}

const initialState: ThemeState = {
  mode: 'light',
  hydrated: false,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setThemeMode(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
      state.hydrated = true;
    },
    toggleThemeMode(state) {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
      state.hydrated = true;
    },
    hydrateThemeMode(state, action: PayloadAction<ThemeMode>) {
      if (!state.hydrated) {
        state.mode = action.payload;
        state.hydrated = true;
      }
    },
  },
});

export const { setThemeMode, toggleThemeMode, hydrateThemeMode } = themeSlice.actions;
export default themeSlice.reducer;

// Load saved appearance preference from AsyncStorage once on app launch.
export const loadPersistedTheme = createAsyncThunk<void, void>(
  'theme/loadPersisted',
  async (_, { dispatch }) => {
    const mode = await loadThemeMode();
    dispatch(hydrateThemeMode(mode));
  },
);

export const selectThemeMode = (state: { theme: ThemeState }): ThemeMode => state.theme.mode;
