import * as SecureStore from 'expo-secure-store';

// The auth token lives in the OS Keychain/Keystore via expo-secure-store.
// Never use AsyncStorage or MMKV for tokens (assignment requirement).
const TOKEN_KEY = 'readlist_auth_token';

export const saveToken = (token: string): Promise<void> =>
  SecureStore.setItemAsync(TOKEN_KEY, token);

export const getToken = (): Promise<string | null> => SecureStore.getItemAsync(TOKEN_KEY);

export const clearToken = (): Promise<void> => SecureStore.deleteItemAsync(TOKEN_KEY);
