import { NextResponse } from 'next/server';
import { hashPassword } from '@/lib/auth/password';
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  getSessionCookieOptions,
} from '@/lib/auth/session';
import { withServerContext } from '@/lib/db';
import { signupSchema } from '@/features/auth/schemas';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const parsed = signupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid signup input' },
      { status: 400 },
    );
  }

  const { email, password } = parsed.data;
  const passwordHash = hashPassword(password);

  try {
    const user = await withServerContext(async (client) => {
      const existing = await client.query<{ id: string }>(
        'SELECT id FROM users WHERE lower(email) = lower($1) LIMIT 1',
        [email],
      );
      if (existing.rows[0]) {
        return null;
      }

      const inserted = await client.query<{ id: string; email: string }>(
        'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email',
        [email, passwordHash],
      );
      return inserted.rows[0] ?? null;
    });

    if (!user) {
      return NextResponse.json(
        { error: 'An account with this email already exists' },
        { status: 409 },
      );
    }

    const token = createSessionToken({ userId: user.id, email: user.email });
    const response = NextResponse.json(
      { userId: user.id, email: user.email, next: '/onboarding' },
      { status: 201 },
    );
    response.cookies.set(SESSION_COOKIE_NAME, token, getSessionCookieOptions());
    return response;
  } catch {
    return NextResponse.json(
      { error: 'Unable to create account right now. Please try again.' },
      { status: 500 },
    );
  }
}
