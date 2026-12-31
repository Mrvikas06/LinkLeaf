import { NextResponse } from 'next/server';
import { getSessionFromCookies } from '@/lib/auth/session';
import { withUserContext } from '@/lib/db';
import { draftSaveSchema } from '@/features/editor/draft-schema';
import { normalizeSeoSettings } from '@/features/editor/seo-schema';
import { normalizeSocials } from '@/features/editor/socials-schema';

export async function PUT(request: Request) {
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

  const parsed = draftSaveSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid draft payload' },
      { status: 400 },
    );
  }

  const { profile, page, blocks } = parsed.data;
  const cleanedSocials = normalizeSocials(profile.socials ?? {});
  const cleanedSeo = page?.seo ? normalizeSeoSettings(page.seo) : undefined;

  try {
    await withUserContext(session.userId, async (client) => {
      await client.query(
        `UPDATE profiles
         SET name = $2, bio = $3, avatar_url = $4, socials = $5::jsonb
         WHERE user_id = $1`,
        [
          session.userId,
          profile.name,
          profile.bio,
          profile.avatar_url ?? null,
          JSON.stringify(cleanedSocials),
        ],
      );

      const pageRes = await client.query<{ id: string }>(
        'SELECT id FROM pages WHERE profile_id = $1 LIMIT 1',
        [session.userId],
      );
      const pageId = pageRes.rows[0]?.id;
      if (!pageId) {
        throw new Error('Page not found');
      }

      const hasPageUpdates =
        cleanedSeo !== undefined ||
        page?.favicon_url !== undefined ||
        page?.theme !== undefined ||
        page?.font !== undefined ||
        page?.corner !== undefined ||
        page?.layout !== undefined;

      if (hasPageUpdates) {
        await client.query(
          `UPDATE pages
           SET theme = COALESCE($2, theme),
               font = COALESCE($3, font),
               corner = COALESCE($4, corner),
               layout = COALESCE($5, layout),
               seo = COALESCE($6::jsonb, seo),
               favicon_url = CASE WHEN $7::boolean THEN $8 ELSE favicon_url END
           WHERE id = $1`,
          [
            pageId,
            page?.theme ?? null,
            page?.font ?? null,
            page?.corner ?? null,
            page?.layout ?? null,
            cleanedSeo !== undefined ? JSON.stringify(cleanedSeo) : null,
            page?.favicon_url !== undefined,
            page?.favicon_url ?? null,
          ],
        );
      }

      await client.query('DELETE FROM blocks WHERE page_id = $1', [pageId]);
      for (let index = 0; index < blocks.length; index += 1) {
        const block = blocks[index]!;
        await client.query(
          `INSERT INTO blocks (id, page_id, type, position, visible, data)
           VALUES ($1, $2, $3, $4, $5, $6::jsonb)`,
          [block.id, pageId, block.type, index, block.visible, JSON.stringify(block.data)],
        );
      }
    });

    return NextResponse.json({ ok: true, savedAt: new Date().toISOString() });
  } catch {
    return NextResponse.json({ error: 'Could not autosave draft.' }, { status: 500 });
  }
}
