import { describe, expect, it } from 'vitest';
import { getAuthErrorMessage } from './errors';

describe('getAuthErrorMessage', () => {
  it('maps known OAuth and session error codes to readable messages', () => {
    expect(getAuthErrorMessage('google_denied')).toMatch(/cancelled/i);
    expect(getAuthErrorMessage('session_expired')).toMatch(/session expired/i);
  });

  it('falls back to raw message when unknown', () => {
    expect(getAuthErrorMessage('Custom error')).toBe('Custom error');
  });
});
