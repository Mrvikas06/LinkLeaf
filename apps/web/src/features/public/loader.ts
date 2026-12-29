import type { EditorBlock } from '@/features/editor/types';
import { withServerContext } from '@/lib/db';
import type { PublicPageData, PublishedPageRecord, SeoSettings } from './types';

function normalizeSeo(seo: SeoSettings | null | undefined): SeoSettings {
  if (!seo || typeof seo !== 'object') {
    return {};
  }

  return {
    ...(typeof seo.title === 'string' && seo.title.trim() ? { title: seo.title.trim() } : {}),
    ...(typeof seo.description === 'string' && seo.description.trim()
      ? { description: seo.description.trim() }
      : {}),
    ...(typeof seo.noIndex === 'boolean' ? { noIndex: seo.noIndex } : {}),
  };
}

/**
 * Converts a database page record (and optional fallback blocks) into a public render payload.
 */
export function normalizePublicPageRecord(
  record: PublishedPageRecord,
  fallbackBlocks: EditorBlock[] = [],
): PublicPageData | null {
  if (!record.published) {
    return null;
  }

  const snapshot = record.published_snapshot;
  const seo = normalizeSeo(record.seo);

  if (snapshot && snapshot.version === 1) {
    return {
      profile: {
        user_id: record.user_id,
        username: snapshot.profile.username,
        name: snapshot.profile.name,
        bio: snapshot.profile.bio,
        avatar_url: snapshot.profile.avatar_url,
        socials: snapshot.profile.socials ?? {},
      },
      page: {
        id: snapshot.page.id,
        theme: snapshot.page.theme,
        font: snapshot.page.font,
        corner: snapshot.page.corner,
        layout: snapshot.page.layout,
        published: true,
        seo,
        favicon_url: record.favicon_url ?? null,
      },
      blocks: [...snapshot.blocks]
        .filter((block) => block.visible)
        .sort((a, b) => a.position - b.position),
      publishedAt: snapshot.publishedAt ?? null,
    };
  }

  return {
    profile: {
      user_id: record.user_id,
      username: record.username,
      name: record.name,
      bio: record.bio,
      avatar_url: record.avatar_url,
      socials: record.socials ?? {},
    },
    page: {
      id: record.page_id,
      theme: record.theme,
      font: record.font,
      corner: record.corner,
      layout: record.layout,
      published: true,
      seo,
      favicon_url: record.favicon_url ?? null,
    },
    blocks: [...fallbackBlocks]
      .filter((block) => block.visible)
      .sort((a, b) => a.position - b.position),
    publishedAt: null,
  };
}

/**
 * Loads a published public page by username (case-insensitive) using server DB context.
 */
export async function getPublicPageByUsername(username: string): Promise<PublicPageData | null> {
  const normalized = username.trim().toLowerCase();
  if (!normalized) {
    return null;
  }

  return withServerContext(async (client) => {
    const pageResult = await client.query<PublishedPageRecord>(
      `SELECT
         p.user_id,
         p.username,
         p.name,
         p.bio,
         p.avatar_url,
         p.socials,
         pg.id AS page_id,
         pg.theme,
         pg.font,
         pg.corner,
         pg.layout,
         pg.seo,
         pg.favicon_url,
         pg.published,
         pg.published_snapshot
       FROM profiles p
       JOIN pages pg ON pg.profile_id = p.user_id
       WHERE lower(p.username) = $1
         AND pg.published = true
       LIMIT 1`,
      [normalized],
    );

    const record = pageResult.rows[0];
    if (!record) {
      return null;
    }

    if (record.published_snapshot && record.published_snapshot.version === 1) {
      return normalizePublicPageRecord(record);
    }

    const blocksResult = await client.query<EditorBlock>(
      `SELECT id, type, position, visible, data
       FROM blocks
       WHERE page_id = $1 AND visible = true
       ORDER BY position ASC`,
      [record.page_id],
    );

    return normalizePublicPageRecord(record, blocksResult.rows);
  });
}
