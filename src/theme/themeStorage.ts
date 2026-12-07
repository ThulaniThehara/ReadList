import AsyncStorage from '@react-native-async-storage/async-storage';

import type { ThemeMode } from './theme';

// Appearance preference is non-sensitive UI state, so it lives in AsyncStorage.
// Auth tokens never go here: they live in SecureStore.
export const THEME_MODE_KEY = 'readlist:theme-mode';

export async function loadThemeMode(): Promise<ThemeMode> {
  try {
    const raw = await AsyncStorage.getItem(THEME_MODE_KEY);
    return raw === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export async function saveThemeMode(mode: ThemeMode): Promise<void> {
  try {
    await AsyncStorage.setItem(THEME_MODE_KEY, mode);
  } catch {
    // Saving is best effort: the in-memory theme keeps working.
  }
}
