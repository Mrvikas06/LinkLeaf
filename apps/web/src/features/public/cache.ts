import { unstable_cache } from 'next/cache';
import { getPublicPageByUsername } from './loader';
import type { PublicPageData } from './types';

/**
 * Returns the canonical cache tag for a public profile username.
 */
export function getPublicPageTag(username: string): string {
  return `public-page:${username.trim().toLowerCase()}`;
}

/**
 * Loads a published public page through Next.js data cache with tag-based revalidation.
 */
export async function getCachedPublicPage(username: string): Promise<PublicPageData | null> {
  const normalized = username.trim().toLowerCase();
  if (!normalized) {
    return null;
  }

  const tag = getPublicPageTag(normalized);
  const cachedLoader = unstable_cache(
    async () => getPublicPageByUsername(normalized),
    ['public-page', normalized],
    {
      tags: [tag],
      revalidate: 3600,
    },
  );

  return cachedLoader();
}
