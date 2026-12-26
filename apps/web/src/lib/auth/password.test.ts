import { describe, expect, it } from 'vitest';
import { hashPassword, verifyPassword } from './password';

describe('password hashing', () => {
  it('hashes passwords with unique salts and verifies valid passwords', () => {
    const hashA = hashPassword('correct-horse-battery');
    const hashB = hashPassword('correct-horse-battery');

    expect(hashA).not.toBe(hashB);
    expect(verifyPassword('correct-horse-battery', hashA)).toBe(true);
    expect(verifyPassword('wrong-password', hashA)).toBe(false);
  });

  it('returns false for malformed stored hashes', () => {
    expect(verifyPassword('anything', 'not-a-valid-hash')).toBe(false);
    expect(verifyPassword('anything', 'salt:short')).toBe(false);
  });
});
