import { afterEach, describe, expect, it } from 'vitest';
import { getDatabaseUrl } from './client';

describe('db client config', () => {
  const originalUrl = process.env.DATABASE_URL;

  afterEach(() => {
    if (originalUrl === undefined) {
      delete process.env.DATABASE_URL;
    } else {
      process.env.DATABASE_URL = originalUrl;
    }
  });

  it('throws a clear error when DATABASE_URL is missing', () => {
    delete process.env.DATABASE_URL;
    expect(() => getDatabaseUrl()).toThrow('DATABASE_URL is not configured');
  });

  it('returns DATABASE_URL when configured', () => {
    process.env.DATABASE_URL = 'postgresql://linkleaf:linkleaf@localhost:5432/linkleaf';
    expect(getDatabaseUrl()).toBe('postgresql://linkleaf:linkleaf@localhost:5432/linkleaf');
  });
});
