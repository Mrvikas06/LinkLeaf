import { NextResponse } from 'next/server';
import { verifyPassword } from '@/lib/auth/password';
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  getSessionCookieOptions,
} from '@/lib/auth/session';
import { withServerContext } from '@/lib/db';
import { loginSchema } from '@/features/auth/schemas';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid login input' },
      { status: 400 },
    );
  }

  const { email, password } = parsed.data;

  try {
    const result = await withServerContext(async (client) => {
      const userRes = await client.query<{
        id: string;
        email: string;
        password_hash: string | null;
      }>('SELECT id, email, password_hash FROM users WHERE lower(email) = lower($1) LIMIT 1', [
        email,
      ]);

      const user = userRes.rows[0];
      if (!user) return { status: 'invalid' as const };
      if (!user.password_hash) return { status: 'google_only' as const };
      if (!verifyPassword(password, user.password_hash)) return { status: 'invalid' as const };

      const profileRes = await client.query<{ username: string }>(
        'SELECT username FROM profiles WHERE user_id = $1 LIMIT 1',
        [user.id],
      );

      return {
        status: 'ok' as const,
        user: { id: user.id, email: user.email },
        hasProfile: Boolean(profileRes.rows[0]),
      };
    });

    if (result.status === 'google_only') {
      return NextResponse.json(
        { error: 'This account uses Google sign-in. Please continue with Google.' },
        { status: 400 },
      );
    }

    if (result.status === 'invalid') {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const token = createSessionToken({ userId: result.user.id, email: result.user.email });
    const response = NextResponse.json({
      userId: result.user.id,
      email: result.user.email,
      next: result.hasProfile ? '/editor' : '/onboarding',
    });
    response.cookies.set(SESSION_COOKIE_NAME, token, getSessionCookieOptions());
    return response;
  } catch {
    return NextResponse.json(
      { error: 'Unable to sign in right now. Please try again.' },
      { status: 500 },
    );
  }
}
