import { NextResponse } from 'next/server';
import {
  OAUTH_STATE_COOKIE,
  buildGoogleAuthUrl,
  generateOAuthState,
  getGoogleOAuthConfig,
} from '@/lib/auth/google';
import { getSessionCookieOptions } from '@/lib/auth/session';

export async function GET(request: Request) {
  const origin = new URL(request.url).origin;
  const config = getGoogleOAuthConfig(origin);
  if (!config) {
    return NextResponse.redirect(new URL('/login?error=google_not_configured', origin));
  }

  const state = generateOAuthState();
  const response = NextResponse.redirect(buildGoogleAuthUrl(config, state));
  response.cookies.set(OAUTH_STATE_COOKIE, state, {
    ...getSessionCookieOptions(600),
  });
  return response;
}
