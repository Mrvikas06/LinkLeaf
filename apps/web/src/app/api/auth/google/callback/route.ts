import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import {
  OAUTH_STATE_COOKIE,
  fetchGoogleUserFromCode,
  getGoogleOAuthConfig,
  verifyOAuthState,
} from '@/lib/auth/google';
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  getSessionCookieOptions,
} from '@/lib/auth/session';
import { withServerContext } from '@/lib/db';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = url.origin;
  const oauthError = url.searchParams.get('error');
  if (oauthError) {
    return NextResponse.redirect(new URL('/login?error=google_denied', origin));
  }

  const config = getGoogleOAuthConfig(origin);
  if (!config) {
    return NextResponse.redirect(new URL('/login?error=google_not_configured', origin));
  }

  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const cookieStore = await cookies();
  const expectedState = cookieStore.get(OAUTH_STATE_COOKIE)?.value;

  if (!code || !verifyOAuthState(expectedState, state)) {
    return NextResponse.redirect(new URL('/login?error=google_invalid_state', origin));
  }

  try {
    const googleUser = await fetchGoogleUserFromCode(config, code);

    const { user, hasProfile } = await withServerContext(async (client) => {
      const existing = await client.query<{ id: string; email: string }>(
        'SELECT id, email FROM users WHERE google_id = $1 OR lower(email) = lower($2) LIMIT 1',
        [googleUser.sub, googleUser.email],
      );

      let userRow = existing.rows[0];
      if (!userRow) {
        const inserted = await client.query<{ id: string; email: string }>(
          'INSERT INTO users (email, google_id) VALUES ($1, $2) RETURNING id, email',
          [googleUser.email.toLowerCase(), googleUser.sub],
        );
        userRow = inserted.rows[0];
      } else {
        await client.query('UPDATE users SET google_id = COALESCE(google_id, $1) WHERE id = $2', [
          googleUser.sub,
          userRow.id,
        ]);
      }

      if (!userRow) {
        throw new Error('Failed to resolve user account');
      }

      const profileRes = await client.query<{ username: string }>(
        'SELECT username FROM profiles WHERE user_id = $1 LIMIT 1',
        [userRow.id],
      );

      return { user: userRow, hasProfile: Boolean(profileRes.rows[0]) };
    });

    const token = createSessionToken({ userId: user.id, email: user.email });
    const destination = hasProfile ? '/editor' : '/onboarding';
    const response = NextResponse.redirect(new URL(destination, origin));
    response.cookies.set(OAUTH_STATE_COOKIE, '', getSessionCookieOptions(0));
    response.cookies.set(SESSION_COOKIE_NAME, token, getSessionCookieOptions());
    return response;
  } catch {
    return NextResponse.redirect(new URL('/login?error=google_failed', origin));
  }
}
