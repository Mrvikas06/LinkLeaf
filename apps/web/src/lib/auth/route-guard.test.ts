import { describe, expect, it } from 'vitest';
import { hasPlausibleSessionCookie, isAuthPath, isProtectedAppPath } from './route-guard';

describe('auth route guard', () => {
  it('identifies protected app paths and public paths', () => {
    expect(isProtectedAppPath('/editor')).toBe(true);
    expect(isProtectedAppPath('/onboarding')).toBe(true);
    expect(isProtectedAppPath('/analytics')).toBe(true);
    expect(isProtectedAppPath('/inbox')).toBe(true);
    expect(isProtectedAppPath('/settings/profile')).toBe(true);
    expect(isProtectedAppPath('/ada-lovelace')).toBe(false);
    expect(isProtectedAppPath('/')).toBe(false);
  });

  it('identifies auth paths and validates cookie structure', () => {
    expect(isAuthPath('/login')).toBe(true);
    expect(isAuthPath('/signup')).toBe(true);
    expect(isAuthPath('/editor')).toBe(false);

    expect(hasPlausibleSessionCookie('abc.def')).toBe(true);
    expect(hasPlausibleSessionCookie(undefined)).toBe(false);
    expect(hasPlausibleSessionCookie('invalid')).toBe(false);
  });
});
