import { loginSchema, registerSchema, splitFullName } from '../schemas';

describe('loginSchema', () => {
  it('accepts a username and password', () => {
    const result = loginSchema.safeParse({ username: 'emilys', password: 'emilyspass' });
    expect(result.success).toBe(true);
  });

  it('rejects empty fields with clear messages', () => {
    const result = loginSchema.safeParse({ username: '', password: '' });
    expect(result.success).toBe(false);
    if (!result.success) {
      const messages = result.error.issues.map((i) => i.message);
      expect(messages).toContain('Username is required');
      expect(messages).toContain('Password is required');
    }
  });
});

describe('registerSchema', () => {
  const valid = {
    fullName: 'Ada Lovelace',
    username: 'ada',
    password: 'secret1',
    confirmPassword: 'secret1',
  };

  it('accepts valid input', () => {
    expect(registerSchema.safeParse(valid).success).toBe(true);
  });

  it('enforces minimum lengths', () => {
    const result = registerSchema.safeParse({
      fullName: 'A',
      username: 'ab',
      password: '123',
      confirmPassword: '123',
    });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.issues).toHaveLength(3);
  });

  it('rejects mismatched passwords on confirmPassword', () => {
    const result = registerSchema.safeParse({ ...valid, confirmPassword: 'different' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['confirmPassword']);
      expect(result.error.issues[0].message).toBe('Passwords do not match');
    }
  });
});

describe('splitFullName', () => {
  it('splits at the first space', () => {
    expect(splitFullName('Ada Lovelace King')).toEqual({
      firstName: 'Ada',
      lastName: 'Lovelace King',
    });
  });

  it('handles a single name', () => {
    expect(splitFullName('Ada')).toEqual({ firstName: 'Ada', lastName: '' });
  });
});
