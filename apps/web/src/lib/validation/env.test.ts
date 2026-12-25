import { describe, expect, it } from 'vitest';
import { parseEnv } from './env';

describe('parseEnv', () => {
  it('provides a default app URL when omitted', () => {
    const parsed = parseEnv({});
    expect(parsed.NEXT_PUBLIC_APP_URL).toBe('http://localhost:3000');
  });

  it('accepts valid optional Postgres, Auth, and Resend variables', () => {
    const parsed = parseEnv({
      NEXT_PUBLIC_APP_URL: 'https://linkleaf.example',
      DATABASE_URL: 'postgresql://linkleaf:linkleaf@localhost:5432/linkleaf',
      AUTH_SECRET: 'super-secret-auth-key',
      RESEND_API_KEY: 're_12345',
    });

    expect(parsed.NEXT_PUBLIC_APP_URL).toBe('https://linkleaf.example');
    expect(parsed.DATABASE_URL).toBe('postgresql://linkleaf:linkleaf@localhost:5432/linkleaf');
  });

  it('rejects invalid URLs and short secrets', () => {
    expect(() => parseEnv({ NEXT_PUBLIC_APP_URL: 'not-a-url' })).toThrow();
    expect(() => parseEnv({ ANALYTICS_SALT_SECRET: 'short' })).toThrow();
    expect(() => parseEnv({ AUTH_SECRET: 'short' })).toThrow();
  });
});
