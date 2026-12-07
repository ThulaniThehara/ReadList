import AsyncStorage from '@react-native-async-storage/async-storage';

import { loadThemeMode, saveThemeMode, THEME_MODE_KEY } from '../themeStorage';

describe('themeStorage', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('defaults to light when nothing is stored', async () => {
    expect(await loadThemeMode()).toBe('light');
  });

  it('saves and loads dark mode across restarts', async () => {
    await saveThemeMode('dark');
    expect(await AsyncStorage.getItem(THEME_MODE_KEY)).toBe('dark');
    expect(await loadThemeMode()).toBe('dark');
  });

  it('falls back to light when stored value is unexpected', async () => {
    await AsyncStorage.setItem(THEME_MODE_KEY, 'sepia');
    expect(await loadThemeMode()).toBe('light');
  });
});
