import { describe, expect, it } from 'vitest';
import { checkRateLimit } from './memory';

describe('checkRateLimit', () => {
  it('allows up to limit requests per window and resets after expiry', () => {
    const key = `test-key-${Math.random()}`;
    const start = 1_000_000;

    expect(checkRateLimit({ key, limit: 2, windowMs: 10_000, now: start }).allowed).toBe(true);
    expect(checkRateLimit({ key, limit: 2, windowMs: 10_000, now: start + 100 }).allowed).toBe(
      true,
    );
    expect(checkRateLimit({ key, limit: 2, windowMs: 10_000, now: start + 200 }).allowed).toBe(
      false,
    );

    expect(checkRateLimit({ key, limit: 2, windowMs: 10_000, now: start + 10_001 }).allowed).toBe(
      true,
    );
  });
});
