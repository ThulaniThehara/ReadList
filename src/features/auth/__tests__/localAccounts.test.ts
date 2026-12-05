import {
  findLocalAccount,
  parseLocalTokenId,
  registerLocalAccount,
  toLocalToken,
} from '../localAccounts';

const mockStore: Record<string, string> = {};

jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(async (key: string) => mockStore[key] ?? null),
  setItemAsync: jest.fn(async (key: string, value: string) => {
    mockStore[key] = value;
  }),
}));

describe('localAccounts', () => {
  const data = { username: 'Ada', password: 'secret1', firstName: 'Ada', lastName: 'Lovelace' };

  it('registers an account that can then sign in', async () => {
    const account = await registerLocalAccount(data);
    expect(await findLocalAccount('ada', 'secret1')).toEqual(account);
  });

  it('rejects a wrong password', async () => {
    expect(await findLocalAccount('ada', 'wrong')).toBeUndefined();
  });

  it('rejects duplicate usernames, ignoring case', async () => {
    await expect(registerLocalAccount({ ...data, username: 'ADA' })).rejects.toThrow(
      'Username is already taken',
    );
  });

  it('round-trips the local token id', () => {
    expect(parseLocalTokenId(toLocalToken(42))).toBe(42);
    expect(parseLocalTokenId('eyJhbGciOi')).toBeNull();
  });
});
