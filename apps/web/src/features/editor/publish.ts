import type { EditorBlock, EditorPageSettings, EditorProfile } from './types';

export interface PublishedSnapshot {
  version: 1;
  publishedAt: string;
  profile: Omit<EditorProfile, 'user_id'>;
  page: Omit<EditorPageSettings, 'published'>;
  blocks: EditorBlock[];
}

/**
 * Builds an immutable snapshot of the user's profile, page settings, and visible blocks.
 */
export function buildPublishedSnapshot(
  params: {
    profile: EditorProfile;
    page: EditorPageSettings;
    blocks: EditorBlock[];
  },
  publishedAt = new Date().toISOString(),
): PublishedSnapshot {
  return {
    version: 1,
    publishedAt,
    profile: {
      username: params.profile.username,
      name: params.profile.name,
      bio: params.profile.bio,
      avatar_url: params.profile.avatar_url,
      socials: { ...params.profile.socials },
    },
    page: {
      id: params.page.id,
      theme: params.page.theme,
      font: params.page.font,
      corner: params.page.corner,
      layout: params.page.layout,
      ...(params.page.seo ? { seo: { ...params.page.seo } } : {}),
      ...(params.page.favicon_url !== undefined ? { favicon_url: params.page.favicon_url } : {}),
    },
    blocks: params.blocks
      .filter((b) => b.visible)
      .sort((a, b) => a.position - b.position)
      .map((b) => ({
        ...b,
        data: { ...b.data },
      })),
  };
}
