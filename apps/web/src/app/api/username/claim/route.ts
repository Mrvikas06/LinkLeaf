import { NextResponse } from 'next/server';
import { getSessionFromCookies } from '@/lib/auth/session';
import { withUserContext } from '@/lib/db';
import { claimUsername } from '@/features/auth/claim';

export async function POST(request: Request) {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const rawUsername =
    typeof body === 'object' && body !== null && 'username' in body
      ? String((body as { username: unknown }).username ?? '')
      : '';

  try {
    const result = await withUserContext(session.userId, (client) =>
      claimUsername(client, session.userId, rawUsername),
    );

    if (!result.ok) {
      return NextResponse.json(
        { error: result.message },
        { status: result.reason === 'taken' ? 409 : 400 },
      );
    }

    return NextResponse.json({ username: result.username });
  } catch {
    return NextResponse.json(
      { error: 'Unable to claim username right now. Please try again.' },
      { status: 500 },
    );
  }
}
