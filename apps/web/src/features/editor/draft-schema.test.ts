import { describe, expect, it } from 'vitest';
import { draftSaveSchema } from './draft-schema';

describe('draftSaveSchema', () => {
  it('validates profile and ordered link blocks', () => {
    const parsed = draftSaveSchema.parse({
      profile: {
        name: 'Ada Lovelace',
        bio: 'Notes on analytical engines.',
        avatar_url: null,
      },
      blocks: [
        {
          id: '11111111-1111-4111-8111-111111111111',
          type: 'link',
          position: 0,
          visible: true,
          data: { title: 'Essays', url: 'https://example.com', subtitle: '' },
        },
      ],
    });

    expect(parsed.blocks).toHaveLength(1);
  });

  it('rejects unsafe block URLs', () => {
    expect(() =>
      draftSaveSchema.parse({
        profile: { name: 'Ada', bio: '' },
        blocks: [
          {
            id: '11111111-1111-4111-8111-111111111111',
            type: 'link',
            position: 0,
            visible: true,
            data: { title: 'Bad', url: 'javascript:alert(1)', subtitle: '' },
          },
        ],
      }),
    ).toThrow();
  });
});
