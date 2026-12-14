import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore } from '@reduxjs/toolkit';

import themeReducer, {
  hydrateThemeMode,
  loadPersistedTheme,
  selectThemeMode,
  setThemeMode,
  toggleThemeMode,
} from '../themeSlice';
import { THEME_MODE_KEY } from '../themeStorage';

describe('themeSlice', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('defaults to light mode', () => {
    const state = themeReducer(undefined, { type: 'unknown' });
    expect(state).toEqual({ mode: 'light', hydrated: false });
  });

  it('toggles between light and dark mode', () => {
    let state = themeReducer(undefined, toggleThemeMode());
    expect(state.mode).toBe('dark');
    expect(state.hydrated).toBe(true);

    state = themeReducer(state, toggleThemeMode());
    expect(state.mode).toBe('light');
  });

  it('sets an explicit mode and prevents late hydration from overwriting it', () => {
    let state = themeReducer(undefined, setThemeMode('dark'));
    state = themeReducer(state, hydrateThemeMode('light'));
    expect(state.mode).toBe('dark');
  });

  it('loads the persisted dark mode preference on startup', async () => {
    await AsyncStorage.setItem(THEME_MODE_KEY, 'dark');
    const store = configureStore({ reducer: { theme: themeReducer } });

    await store.dispatch(loadPersistedTheme());

    expect(selectThemeMode(store.getState())).toBe('dark');
  });
});
