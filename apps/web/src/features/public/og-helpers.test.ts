import { describe, expect, it } from 'vitest';
import { buildOgCardModel } from './og-helpers';
import type { PublicPageData } from './types';

const sampleData: PublicPageData = {
  profile: {
    user_id: 'user-1',
    username: 'maya',
    name: 'Maya Lin',
    bio: 'Independent illustrator and zine maker based in Portland.',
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
  blocks: [
    {
      id: 'b1',
      type: 'link',
      position: 0,
      visible: true,
      data: { title: 'Portfolio', url: 'https://maya.example' },
    },
    {
      id: 'b2',
      type: 'link',
      position: 1,
      visible: true,
      data: { title: 'Shop', url: 'https://shop.maya.example' },
    },
  ],
  publishedAt: null,
};

describe('buildOgCardModel', () => {
  it('returns fallback Linkleaf card when profile data is missing', () => {
    const model = buildOgCardModel('unknown', null);
    expect(model.displayName).toBe('Linkleaf');
    expect(model.handle).toBe('@unknown');
    expect(model.initial).toBe('L');
    expect(model.linkCount).toBe(0);
  });

  it('builds card model with link count and truncated bio', () => {
    const longBio = 'Word '.repeat(50);
    const model = buildOgCardModel('maya', {
      ...sampleData,
      profile: { ...sampleData.profile, bio: longBio },
    });

    expect(model.displayName).toBe('Maya Lin');
    expect(model.handle).toBe('@maya');
    expect(model.initial).toBe('M');
    expect(model.linkCount).toBe(2);
    expect(model.bio.length).toBeLessThanOrEqual(140);
    expect(model.bio.endsWith('\u2026')).toBe(true);
  });
});
