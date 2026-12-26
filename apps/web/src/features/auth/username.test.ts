import { describe, expect, it } from 'vitest';
import { RESERVED_USERNAMES } from '@/lib/constants';
import { usernameSchema } from './username';

describe('usernameSchema', () => {
  it('normalizes valid usernames to lowercase', () => {
    expect(usernameSchema.parse('  Ada-Lovelace ')).toBe('ada-lovelace');
  });

  it('blocks every reserved app route and system name', () => {
    for (const reserved of RESERVED_USERNAMES) {
      expect(() => usernameSchema.parse(reserved)).toThrow();
    }
  });

  it('rejects consecutive hyphens, leading hyphens, and short names', () => {
    expect(() => usernameSchema.parse('ab')).toThrow();
    expect(() => usernameSchema.parse('-ada')).toThrow();
    expect(() => usernameSchema.parse('ada--lovelace')).toThrow();
  });
});
