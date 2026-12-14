import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// DummyJSON does not store users created with /users/add, so accounts registered in the app
// are kept on the device (in SecureStore, i.e. Keychain/Keystore) and checked at login.
const ACCOUNTS_KEY = 'readlist_local_accounts';
let webMemoryAccounts: LocalAccount[] = [];

export const LOCAL_TOKEN_PREFIX = 'local-';

export interface LocalAccount {
  id: number;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
}

const loadAccounts = async (): Promise<LocalAccount[]> => {
  if (Platform.OS === 'web') return webMemoryAccounts;
  const raw = await SecureStore.getItemAsync(ACCOUNTS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as LocalAccount[];
  } catch {
    return [];
  }
};

const sameUsername = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

export const registerLocalAccount = async (
  data: Omit<LocalAccount, 'id'>,
): Promise<LocalAccount> => {
  const accounts = await loadAccounts();
  if (accounts.some((account) => sameUsername(account.username, data.username))) {
    throw new Error('Username is already taken');
  }
  const account: LocalAccount = { ...data, id: Date.now() };
  const updated = [...accounts, account];
  if (Platform.OS === 'web') {
    webMemoryAccounts = updated;
  } else {
    await SecureStore.setItemAsync(ACCOUNTS_KEY, JSON.stringify(updated));
  }
  return account;
};

export const findLocalAccount = async (
  username: string,
  password: string,
): Promise<LocalAccount | undefined> => {
  const accounts = await loadAccounts();
  return accounts.find(
    (account) => sameUsername(account.username, username) && account.password === password,
  );
};

export const findLocalAccountById = async (id: number): Promise<LocalAccount | undefined> => {
  const accounts = await loadAccounts();
  return accounts.find((account) => account.id === id);
};

export const toLocalToken = (id: number): string => `${LOCAL_TOKEN_PREFIX}${id}`;

export const parseLocalTokenId = (token: string): number | null => {
  if (!token.startsWith(LOCAL_TOKEN_PREFIX)) return null;
  const id = Number(token.slice(LOCAL_TOKEN_PREFIX.length));
  return Number.isFinite(id) ? id : null;
};
