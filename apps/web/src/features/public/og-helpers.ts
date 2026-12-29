import type { PublicPageData } from './types';

export interface OgCardModel {
  displayName: string;
  handle: string;
  bio: string;
  linkCount: number;
  initial: string;
}

function truncateText(text: string, maxLength: number): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) {
    return normalized;
  }
  return `${normalized.slice(0, maxLength - 1).trimEnd()}\u2026`;
}

/**
 * Prepares truncated display strings and counts for the OpenGraph card renderer.
 */
export function buildOgCardModel(username: string, data: PublicPageData | null): OgCardModel {
  const fallbackHandle = username.trim().toLowerCase() || 'linkleaf';

  if (!data) {
    return {
      displayName: 'Linkleaf',
      handle: `@${fallbackHandle}`,
      bio: 'One calm, fast page for everything you share.',
      linkCount: 0,
      initial: 'L',
    };
  }

  const rawName = data.profile.name.trim() || `@${data.profile.username}`;
  const displayName = truncateText(rawName, 40);
  const bio =
    truncateText(
      data.page.seo.description?.trim() ||
        data.profile.bio.trim() ||
        `Explore ${rawName}'s curated links on Linkleaf.`,
      140,
    ) || `Explore ${rawName}'s curated links on Linkleaf.`;

  const initial = (rawName.replace(/^@/, '').charAt(0) || 'L').toUpperCase();

  return {
    displayName,
    handle: `@${data.profile.username}`,
    bio,
    linkCount: data.blocks.length,
    initial,
  };
}
