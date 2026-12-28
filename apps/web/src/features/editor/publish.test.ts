import { describe, expect, it } from 'vitest';
import { buildPublishedSnapshot } from './publish';
import type { EditorBlock, EditorPageSettings, EditorProfile } from './types';

const PROFILE: EditorProfile = {
  user_id: 'user-1',
  username: 'ada-lovelace',
  name: 'Ada Lovelace',
  bio: 'Notes on machines.',
  avatar_url: null,
  socials: { github: 'https://github.com/ada' },
};

const PAGE: EditorPageSettings = {
  id: 'page-1',
  theme: 'paper-sage',
  font: 'newsreader',
  corner: 'rounded-lg',
  layout: 'card',
  published: false,
};

const BLOCKS: EditorBlock[] = [
  {
    id: 'b1',
    type: 'link',
    position: 0,
    visible: true,
    data: { title: 'Published Link', url: 'https://example.com', subtitle: '' },
  },
  {
    id: 'b2',
    type: 'link',
    position: 1,
    visible: false,
    data: { title: 'Hidden Draft Link', url: 'https://example.com/draft', subtitle: '' },
  },
];

describe('buildPublishedSnapshot', () => {
  it('captures only visible blocks and stays isolated from later draft mutations', () => {
    const draftBlocks = BLOCKS.map((b) => ({ ...b, data: { ...b.data } }));
    const snapshot = buildPublishedSnapshot(
      { profile: PROFILE, page: PAGE, blocks: draftBlocks },
      '2026-12-28T12:00:00.000Z',
    );

    expect(snapshot.blocks).toHaveLength(1);
    expect(snapshot.blocks[0]?.id).toBe('b1');

    // Mutate draft after publishing; snapshot must remain unchanged
    draftBlocks[0]!.data.title = 'Edited Draft Title';
    expect(snapshot.blocks[0]?.data.title).toBe('Published Link');
  });
});
