import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { getPublicPageTag } from '@/features/public/cache';
import { getSessionFromCookies } from '@/lib/auth/session';
import { withUserContext } from '@/lib/db';
import { buildPublishedSnapshot } from '@/features/editor/publish';
import { loadEditorDraft } from '@/features/editor/server';

export async function POST() {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  try {
    const draft = await loadEditorDraft(session.userId);
    if (!draft) {
      return NextResponse.json({ error: 'Complete onboarding before publishing' }, { status: 404 });
    }

    const snapshot = buildPublishedSnapshot(draft);

    await withUserContext(session.userId, async (client) => {
      await client.query(
        `UPDATE pages
         SET published = true, published_snapshot = $2::jsonb
         WHERE id = $1 AND profile_id = $3`,
        [draft.page.id, JSON.stringify(snapshot), session.userId],
      );
    });

    revalidateTag(getPublicPageTag(draft.profile.username), 'max');
    revalidatePath(`/${draft.profile.username}`);

    return NextResponse.json({
      published: true,
      publishedAt: snapshot.publishedAt,
      url: `/${draft.profile.username}`,
    });
  } catch {
    return NextResponse.json({ error: 'Could not publish page right now.' }, { status: 500 });
  }
}
