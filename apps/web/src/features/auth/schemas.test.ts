import { describe, expect, it } from 'vitest';
import { loginSchema, signupSchema } from './schemas';

describe('auth schemas', () => {
  it('normalizes email and enforces minimum password length on signup', () => {
    const parsed = signupSchema.parse({
      email: '  Ada@Linkleaf.Example ',
      password: 'long-enough-password',
    });
    expect(parsed.email).toBe('ada@linkleaf.example');

    expect(() =>
      signupSchema.parse({ email: 'ada@linkleaf.example', password: 'short' }),
    ).toThrow();
  });

  it('requires non-empty password on login', () => {
    expect(() => loginSchema.parse({ email: 'ada@linkleaf.example', password: '' })).toThrow();
  });
});
