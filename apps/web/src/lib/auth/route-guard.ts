export const SESSION_COOKIE_NAME = 'linkleaf_session';

const PROTECTED_PREFIXES = ['/onboarding', '/editor', '/analytics', '/inbox', '/settings'];
const AUTH_ROUTES = ['/login', '/signup'];

/**
 * Returns true if the pathname requires an authenticated session.
 */
export function isProtectedAppPath(pathname: string): boolean {
  return PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

/**
 * Returns true if the pathname is a login/signup route.
 */
export function isAuthPath(pathname: string): boolean {
  return AUTH_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

/**
 * Performs a lightweight structural check on the session cookie value for Edge middleware.
 * Full cryptographic HMAC verification happens in Node.js server components/routes.
 */
export function hasPlausibleSessionCookie(cookieValue: string | undefined): boolean {
  if (!cookieValue) return false;
  const parts = cookieValue.split('.');
  return parts.length === 2 && Boolean(parts[0]) && Boolean(parts[1]);
}
