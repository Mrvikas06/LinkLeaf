import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { getPublicPageTag } from '@/features/public/cache';
import { getSessionFromCookies } from '@/lib/auth/session';
import { withUserContext } from '@/lib/db';

/**
 * POST /api/editor/unpublish: Takes the authenticated creator's public page offline.
 */
export async function POST() {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  try {
    const username = await withUserContext(session.userId, async (client) => {
      const profileRes = await client.query<{ username: string }>(
        'SELECT username FROM profiles WHERE user_id = $1 LIMIT 1',
        [session.userId],
      );
      const handle = profileRes.rows[0]?.username;
      if (!handle) {
        return null;
      }

      await client.query('UPDATE pages SET published = false WHERE profile_id = $1', [
        session.userId,
      ]);
      return handle;
    });

    if (!username) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    }

    revalidateTag(getPublicPageTag(username), 'max');
    revalidatePath(`/${username}`);

    return NextResponse.json({ ok: true, published: false });
  } catch {
    return NextResponse.json({ error: 'Could not unpublish page.' }, { status: 500 });
  }
}
