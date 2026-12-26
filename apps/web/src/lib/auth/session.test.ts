import { describe, expect, it } from 'vitest';
import { createSessionToken, verifySessionToken } from './session';

const TEST_SECRET = 'test-session-secret-123456';

describe('session tokens', () => {
  it('signs and verifies valid session payloads', () => {
    const token = createSessionToken(
      { userId: '11111111-1111-4111-8111-111111111111', email: 'ada@linkleaf.example' },
      TEST_SECRET,
      1_700_000_000_000,
    );

    const payload = verifySessionToken(token, TEST_SECRET, 1_700_000_010_000);
    expect(payload?.userId).toBe('11111111-1111-4111-8111-111111111111');
    expect(payload?.email).toBe('ada@linkleaf.example');
  });

  it('rejects tampered or expired tokens', () => {
    const token = createSessionToken(
      { userId: '11111111-1111-4111-8111-111111111111', email: 'ada@linkleaf.example' },
      TEST_SECRET,
      1_700_000_000_000,
    );

    expect(verifySessionToken(`${token}tampered`, TEST_SECRET, 1_700_000_010_000)).toBeNull();
    expect(verifySessionToken(token, 'wrong-secret-12345678', 1_700_000_010_000)).toBeNull();
    expect(verifySessionToken(token, TEST_SECRET, 1_700_000_000_000 + 8 * 86_400_000)).toBeNull();
  });
});
