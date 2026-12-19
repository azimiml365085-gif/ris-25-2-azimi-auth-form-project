import { describe, expect, it } from 'vitest';
import {
  DEMO_LOGIN,
  DEMO_PASSWORD,
  isDemoAccount,
  loadUserSession,
  saveUserSession,
  STORAGE_KEY,
  validateCredentials,
} from './auth-storage';

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    removeItem: (key: string) => {
      map.delete(key);
    },
  };
}

describe('validateCredentials', () => {
  it('rejects empty login and short password', () => {
    const result = validateCredentials('  ', '123');
    expect(result.isValid).toBe(false);
    expect(result.loginError).not.toBe('');
    expect(result.passwordError).not.toBe('');
  });

  it('accepts valid login and password', () => {
    const result = validateCredentials('user@example.com', 'secret123');
    expect(result.isValid).toBe(true);
    expect(result.loginError).toBe('');
    expect(result.passwordError).toBe('');
  });
});

describe('isDemoAccount', () => {
  it('recognizes demo credentials case-insensitively on login', () => {
    expect(isDemoAccount(DEMO_LOGIN.toUpperCase(), DEMO_PASSWORD)).toBe(true);
    expect(isDemoAccount('other@microstuck.ru', DEMO_PASSWORD)).toBe(false);
  });
});

describe('storage helpers', () => {
  it('saves to localStorage when remember is true and clears sessionStorage', () => {
    const local = createMemoryStorage();
    const session = createMemoryStorage();
    session.setItem(STORAGE_KEY, '{"login":"old","remember":false}');

    saveUserSession(local, session, { login: 'test@microstuck.ru', remember: true });

    expect(session.getItem(STORAGE_KEY)).toBeNull();
    expect(loadUserSession(local, session)).toEqual({
      login: 'test@microstuck.ru',
      remember: true,
    });
  });

  it('returns null on corrupted JSON', () => {
    const local = createMemoryStorage();
    const session = createMemoryStorage();
    local.setItem(STORAGE_KEY, '{broken');

    expect(loadUserSession(local, session)).toBeNull();
  });
});