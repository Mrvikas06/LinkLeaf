import { describe, expect, it } from 'vitest';
import { buildPublicMetadata } from './metadata';
import type { PublicPageData } from './types';

const baseData: PublicPageData = {
  profile: {
    user_id: 'user-1',
    username: 'maya',
    name: 'Maya Lin',
    bio: 'Illustrator and zine maker.',
    avatar_url: null,
    socials: {},
  },
  page: {
    id: 'page-1',
    theme: 'paper-sage',
    font: 'newsreader',
    corner: 'soft',
    layout: 'card',
    published: true,
    seo: {},
    favicon_url: null,
  },
  blocks: [],
  publishedAt: null,
};

describe('buildPublicMetadata', () => {
  it('returns noindex fallback metadata when page is missing', () => {
    const meta = buildPublicMetadata('missing', null);
    expect(meta.title).toBe('Page not found | Linkleaf');
    expect(meta.robots).toEqual({ index: false, follow: false });
  });

  it('uses custom SEO title, description, favicon, and noIndex when provided', () => {
    const meta = buildPublicMetadata('maya', {
      ...baseData,
      page: {
        ...baseData.page,
        favicon_url: '/api/uploads/media/icon.png',
        seo: {
          title: 'Maya Studio',
          description: 'Prints and newsletter.',
          noIndex: true,
        },
      },
    });

    expect(meta.title).toBe('Maya Studio');
    expect(meta.description).toBe('Prints and newsletter.');
    expect(meta.robots).toEqual({ index: false, follow: false });
    expect(meta.icons).toEqual({
      icon: [{ url: '/api/uploads/media/icon.png' }],
      shortcut: [{ url: '/api/uploads/media/icon.png' }],
    });
  });

  it('falls back to profile name and bio and configures OpenGraph image', () => {
    const meta = buildPublicMetadata('maya', baseData);
    expect(meta.title).toBe('Maya Lin (@maya) | Linkleaf');
    expect(meta.description).toBe('Illustrator and zine maker.');
    expect(meta.openGraph?.title).toBe('Maya Lin (@maya) | Linkleaf');
    expect(meta.twitter).toMatchObject({ card: 'summary_large_image' });
  });
});
