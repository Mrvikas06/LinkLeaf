import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { SESSION_COOKIE_NAME } from './route-guard';

export { SESSION_COOKIE_NAME };
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface SessionPayload {
  userId: string;
  email: string;
  exp: number;
}

/**
 * Returns the HMAC signing secret for session cookies.
 */
export function getSessionSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (secret && secret.length >= 16) {
    return secret;
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('AUTH_SECRET must be configured with at least 16 characters in production');
  }
  return 'linkleaf-dev-session-secret-change-me';
}

function signData(encodedPayload: string, secret: string): string {
  return createHmac('sha256', secret).update(encodedPayload).digest('base64url');
}

/**
 * Creates a signed, expiring session token for the given user.
 */
export function createSessionToken(
  user: { userId: string; email: string },
  secret = getSessionSecret(),
  nowMs = Date.now(),
): string {
  const payload: SessionPayload = {
    userId: user.userId,
    email: user.email,
    exp: Math.floor(nowMs / 1000) + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = signData(encoded, secret);
  return `${encoded}.${signature}`;
}

/**
 * Verifies a signed session token and returns its payload if valid and unexpired.
 */
export function verifySessionToken(
  token: string,
  secret = getSessionSecret(),
  nowMs = Date.now(),
): SessionPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, signature] = parts;
  if (!encoded || !signature) return null;

  const expectedSig = signData(encoded, secret);
  const sigBuf = Buffer.from(signature, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SessionPayload;
    if (!parsed.userId || !parsed.email || typeof parsed.exp !== 'number') {
      return null;
    }
    if (parsed.exp <= Math.floor(nowMs / 1000)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Reads and verifies the current session from Next.js request cookies.
 */
export async function getSessionFromCookies(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

/**
 * Returns standard cookie attributes for setting or clearing the session cookie.
 */
export function getSessionCookieOptions(maxAge = SESSION_TTL_SECONDS) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    maxAge,
  };
}
