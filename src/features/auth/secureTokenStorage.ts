import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// The auth token lives in the OS Keychain/Keystore via expo-secure-store on mobile.
// Never use AsyncStorage or MMKV for tokens (assignment requirement).
// Web has no native Keychain/Keystore, so keep the token in memory only during web preview.
const TOKEN_KEY = 'readlist_auth_token';
let webMemoryToken: string | null = null;

export const saveToken = (token: string): Promise<void> => {
  if (Platform.OS === 'web') {
    webMemoryToken = token;
    return Promise.resolve();
  }
  return SecureStore.setItemAsync(TOKEN_KEY, token);
};

export const getToken = (): Promise<string | null> => {
  if (Platform.OS === 'web') return Promise.resolve(webMemoryToken);
  return SecureStore.getItemAsync(TOKEN_KEY);
};

export const clearToken = (): Promise<void> => {
  if (Platform.OS === 'web') {
    webMemoryToken = null;
    return Promise.resolve();
  }
  return SecureStore.deleteItemAsync(TOKEN_KEY);
};
