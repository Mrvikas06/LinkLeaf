import type { Metadata } from 'next';
import type { PublicPageData } from './types';

function getSiteOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_APP_URL ?? process.env.APP_URL;
  if (configured && configured.trim().length > 0) {
    return configured.replace(/\/+$/, '');
  }
  return 'http://localhost:3000';
}

/**
 * Builds Next.js Metadata for a public profile page or its 404 fallback.
 */
export function buildPublicMetadata(username: string, data: PublicPageData | null): Metadata {
  if (!data) {
    return {
      title: 'Page not found | Linkleaf',
      description: 'This Linkleaf page is unclaimed or not published yet.',
      robots: { index: false, follow: false },
    };
  }

  const origin = getSiteOrigin();
  const handle = data.profile.username;
  const pageUrl = `${origin}/${handle}`;
  const ogImageUrl = `${pageUrl}/opengraph-image`;

  const displayName = data.profile.name.trim() || `@${handle}`;
  const title = data.page.seo.title?.trim() || `${displayName} (@${handle}) | Linkleaf`;
  const description =
    data.page.seo.description?.trim() ||
    data.profile.bio.trim() ||
    `Explore ${displayName}'s links on Linkleaf.`;

  const faviconUrl = data.page.favicon_url?.trim() || undefined;

  return {
    title,
    description,
    alternates: {
      canonical: pageUrl,
    },
    ...(faviconUrl
      ? {
          icons: {
            icon: [{ url: faviconUrl }],
            shortcut: [{ url: faviconUrl }],
          },
        }
      : {}),
    ...(data.page.seo.noIndex
      ? {
          robots: { index: false, follow: false },
        }
      : {}),
    openGraph: {
      type: 'profile',
      url: pageUrl,
      title,
      description,
      siteName: 'Linkleaf',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${displayName} (@${handle}) on Linkleaf`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
  };
}
