import { NextResponse } from 'next/server';
import { getSessionFromCookies } from '@/lib/auth/session';
import { withUserContext } from '@/lib/db';
import { profileUpdateSchema } from '@/features/editor/schemas';

export async function PATCH(request: Request) {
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

  const parsed = profileUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid profile update' },
      { status: 400 },
    );
  }

  try {
    const updated = await withUserContext(session.userId, async (client) => {
      const res = await client.query<{ name: string; bio: string; avatar_url: string | null }>(
        `UPDATE profiles
         SET name = $2, bio = $3, avatar_url = $4
         WHERE user_id = $1
         RETURNING name, bio, avatar_url`,
        [session.userId, parsed.data.name, parsed.data.bio, parsed.data.avatar_url ?? null],
      );
      return res.rows[0] ?? null;
    });

    if (!updated) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    }

    return NextResponse.json({ profile: updated });
  } catch {
    return NextResponse.json({ error: 'Unable to update profile right now.' }, { status: 500 });
  }
}
