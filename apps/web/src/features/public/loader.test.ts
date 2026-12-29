import { describe, expect, it } from 'vitest';
import { normalizePublicPageRecord } from './loader';
import type { PublishedPageRecord } from './types';

function makeRecord(overrides: Partial<PublishedPageRecord> = {}): PublishedPageRecord {
  return {
    user_id: 'user-1',
    username: 'maya',
    name: 'Maya Lin',
    bio: 'Designer and writer.',
    avatar_url: '/api/uploads/avatars/maya.png',
    socials: { github: 'https://github.com/maya' },
    page_id: 'page-1',
    theme: 'paper-sage',
    font: 'newsreader',
    corner: 'soft',
    layout: 'card',
    seo: { title: 'Maya Lin', description: 'Portfolio and links' },
    favicon_url: null,
    published: true,
    published_snapshot: null,
    ...overrides,
  };
}

describe('normalizePublicPageRecord', () => {
  it('returns null when page is not published', () => {
    const record = makeRecord({ published: false });
    expect(normalizePublicPageRecord(record)).toBeNull();
  });

  it('prefers published_snapshot over draft fields', () => {
    const record = makeRecord({
      name: 'Draft Name',
      published_snapshot: {
        version: 1,
        publishedAt: '2026-01-01T00:00:00.000Z',
        profile: {
          username: 'maya',
          name: 'Published Name',
          bio: 'Published bio',
          avatar_url: null,
          socials: { website: 'https://maya.example' },
        },
        page: {
          id: 'page-1',
          theme: 'paper-sage',
          font: 'newsreader',
          corner: 'soft',
          layout: 'plain',
        },
        blocks: [
          {
            id: 'b2',
            type: 'link',
            position: 2,
            visible: true,
            data: { title: 'Second', url: 'https://two.example' },
          },
          {
            id: 'b1',
            type: 'link',
            position: 1,
            visible: true,
            data: { title: 'First', url: 'https://one.example' },
          },
          {
            id: 'b3',
            type: 'link',
            position: 0,
            visible: false,
            data: { title: 'Hidden', url: 'https://hidden.example' },
          },
        ],
      },
    });

    const result = normalizePublicPageRecord(record);
    expect(result).not.toBeNull();
    expect(result?.profile.name).toBe('Published Name');
    expect(result?.page.layout).toBe('plain');
    expect(result?.page.seo.title).toBe('Maya Lin');
    expect(result?.blocks.map((b) => b.id)).toEqual(['b1', 'b2']);
  });

  it('falls back to record and visible fallback blocks when snapshot is null', () => {
    const record = makeRecord({ published_snapshot: null });
    const result = normalizePublicPageRecord(record, [
      {
        id: 'b-hidden',
        type: 'link',
        position: 0,
        visible: false,
        data: { title: 'Hidden', url: 'https://hidden.example' },
      },
      {
        id: 'b-vis',
        type: 'link',
        position: 1,
        visible: true,
        data: { title: 'Visible', url: 'https://vis.example' },
      },
    ]);

    expect(result?.profile.name).toBe('Maya Lin');
    expect(result?.blocks.map((b) => b.id)).toEqual(['b-vis']);
  });
});
