import { redirect } from 'next/navigation';
import { getSessionFromCookies, type SessionPayload } from '@/lib/auth/session';

/**
 * Returns the verified session user or null when unauthenticated.
 */
export async function getCurrentUser(): Promise<SessionPayload | null> {
  return getSessionFromCookies();
}

/**
 * Requires an authenticated session user, redirecting to /login otherwise.
 */
export async function requireUser(): Promise<SessionPayload> {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login?error=session_expired');
  }
  return user;
}
