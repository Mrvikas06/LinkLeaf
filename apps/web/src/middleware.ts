import { NextResponse, type NextRequest } from 'next/server';
import { hasPlausibleSessionCookie, isAuthPath, isProtectedAppPath } from '@/lib/auth/route-guard';
import { SESSION_COOKIE_NAME } from '@/lib/auth/session';

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const hasSession = hasPlausibleSessionCookie(request.cookies.get(SESSION_COOKIE_NAME)?.value);

  if (isProtectedAppPath(pathname) && !hasSession) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthPath(pathname) && hasSession) {
    return NextResponse.redirect(new URL('/editor', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/onboarding/:path*',
    '/editor/:path*',
    '/analytics/:path*',
    '/inbox/:path*',
    '/settings/:path*',
    '/login',
    '/signup',
  ],
};
