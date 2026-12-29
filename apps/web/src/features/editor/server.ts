import { withUserContext, type BlockRow, type PageRow, type ProfileRow } from '@/lib/db';
import type { EditorDraft } from './types';

/**
 * Loads the authenticated user's profile, page settings, and ordered blocks.
 * Returns null if the user has not completed onboarding yet.
 */
export async function loadEditorDraft(userId: string): Promise<EditorDraft | null> {
  return withUserContext(userId, async (client) => {
    const profileRes = await client.query<ProfileRow>(
      'SELECT user_id, username, name, bio, avatar_url, socials FROM profiles WHERE user_id = $1 LIMIT 1',
      [userId],
    );
    const profile = profileRes.rows[0];
    if (!profile) return null;

    const pageRes = await client.query<PageRow>(
      'SELECT id, profile_id, theme, font, corner, layout, seo, favicon_url, published FROM pages WHERE profile_id = $1 LIMIT 1',
      [userId],
    );
    const page = pageRes.rows[0];
    if (!page) return null;

    const blocksRes = await client.query<BlockRow>(
      'SELECT id, type, position, visible, data FROM blocks WHERE page_id = $1 ORDER BY position ASC',
      [page.id],
    );

    return {
      profile: {
        user_id: profile.user_id,
        username: profile.username,
        name: profile.name,
        bio: profile.bio,
        avatar_url: profile.avatar_url,
        socials: profile.socials ?? {},
      },
      page: {
        id: page.id,
        theme: page.theme,
        font: page.font,
        corner: page.corner,
        layout: page.layout,
        published: page.published,
        seo: (page.seo as EditorDraft['page']['seo']) ?? {},
        favicon_url: page.favicon_url ?? null,
      },
      blocks: blocksRes.rows.map((block) => ({
        id: block.id,
        type: block.type,
        position: block.position,
        visible: block.visible,
        data: block.data ?? {},
      })),
    };
  });
}
