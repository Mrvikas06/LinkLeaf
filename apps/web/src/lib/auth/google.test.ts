import { describe, expect, it } from 'vitest';
import { buildGoogleAuthUrl, generateOAuthState, verifyOAuthState } from './google';

describe('Google OAuth helpers', () => {
  it('generates and verifies CSRF state tokens in constant time', () => {
    const state = generateOAuthState();
    expect(state.length).toBeGreaterThanOrEqual(24);
    expect(verifyOAuthState(state, state)).toBe(true);
    expect(verifyOAuthState(state, 'tampered-state')).toBe(false);
    expect(verifyOAuthState(undefined, state)).toBe(false);
  });

  it('builds a valid Google OAuth authorization URL', () => {
    const url = new URL(
      buildGoogleAuthUrl(
        {
          clientId: 'client-123',
          clientSecret: 'secret-456',
          redirectUri: 'https://linkleaf.example/api/auth/google/callback',
        },
        'state-abc',
      ),
    );

    expect(url.origin).toBe('https://accounts.google.com');
    expect(url.searchParams.get('client_id')).toBe('client-123');
    expect(url.searchParams.get('state')).toBe('state-abc');
    expect(url.searchParams.get('scope')).toBe('openid email profile');
  });
});
