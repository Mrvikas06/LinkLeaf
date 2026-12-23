import { describe, expect, it } from 'vitest';
import { parseEnv } from './env';

describe('parseEnv', () => {
  it('provides a default app URL when omitted', () => {
    const parsed = parseEnv({});
    expect(parsed.NEXT_PUBLIC_APP_URL).toBe('http://localhost:3000');
  });

  it('accepts valid optional Supabase and Resend variables', () => {
    const parsed = parseEnv({
      NEXT_PUBLIC_APP_URL: 'https://linkleaf.example',
      NEXT_PUBLIC_SUPABASE_URL: 'https://project.supabase.co',
      NEXT_PUBLIC_SUPABASE_ANON_KEY: 'anon-key',
      RESEND_API_KEY: 're_12345',
    });

    expect(parsed.NEXT_PUBLIC_APP_URL).toBe('https://linkleaf.example');
    expect(parsed.NEXT_PUBLIC_SUPABASE_URL).toBe('https://project.supabase.co');
  });

  it('rejects invalid URLs and short analytics secrets', () => {
    expect(() => parseEnv({ NEXT_PUBLIC_APP_URL: 'not-a-url' })).toThrow();
    expect(() => parseEnv({ ANALYTICS_SALT_SECRET: 'short' })).toThrow();
  });
});
