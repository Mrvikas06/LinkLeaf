import { describe, expect, it } from 'vitest';
import type { EditorBlock } from './types';
import { moveBlockByOffset, normalizeBlockPositions, reorderBlocks } from './reorder';

const makeBlock = (id: string, position: number): EditorBlock => ({
  id,
  type: 'link',
  position,
  visible: true,
  data: { title: id, url: 'https://example.com', subtitle: '' },
});

describe('block reorder helpers', () => {
  it('reorders blocks by id and normalizes positions', () => {
    const blocks = [makeBlock('a', 0), makeBlock('b', 1), makeBlock('c', 2)];
    const moved = reorderBlocks(blocks, 'c', 'a');

    expect(moved.map((b) => [b.id, b.position])).toEqual([
      ['c', 0],
      ['a', 1],
      ['b', 2],
    ]);
  });

  it('moves blocks by relative offset and respects list bounds', () => {
    const blocks = [makeBlock('a', 0), makeBlock('b', 1)];
    expect(moveBlockByOffset(blocks, 'a', -1).map((b) => b.id)).toEqual(['a', 'b']);
    expect(moveBlockByOffset(blocks, 'a', 1).map((b) => b.id)).toEqual(['b', 'a']);
    expect(normalizeBlockPositions([makeBlock('x', 5)]).map((b) => b.position)).toEqual([0]);
  });
});
