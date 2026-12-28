import type { EditorBlock } from './types';

function arrayMove<T>(items: T[], from: number, to: number): T[] {
  const next = items.slice();
  const [moved] = next.splice(from, 1);
  if (moved !== undefined) {
    next.splice(to, 0, moved);
  }
  return next;
}

/**
 * Re-indexes block positions sequentially (0..n-1).
 */
export function normalizeBlockPositions(blocks: EditorBlock[]): EditorBlock[] {
  return blocks.map((block, index) => ({ ...block, position: index }));
}

/**
 * Moves a block from activeId to overId and normalizes all positions.
 */
export function reorderBlocks(
  blocks: EditorBlock[],
  activeId: string,
  overId: string,
): EditorBlock[] {
  if (activeId === overId) return blocks;
  const oldIndex = blocks.findIndex((b) => b.id === activeId);
  const newIndex = blocks.findIndex((b) => b.id === overId);
  if (oldIndex === -1 || newIndex === -1) return blocks;
  return normalizeBlockPositions(arrayMove(blocks, oldIndex, newIndex));
}

/**
 * Moves a block by a relative offset (-1 for up, +1 for down) and normalizes positions.
 */
export function moveBlockByOffset(
  blocks: EditorBlock[],
  blockId: string,
  offset: -1 | 1,
): EditorBlock[] {
  const index = blocks.findIndex((b) => b.id === blockId);
  if (index === -1) return blocks;
  const targetIndex = index + offset;
  if (targetIndex < 0 || targetIndex >= blocks.length) return blocks;
  return normalizeBlockPositions(arrayMove(blocks, index, targetIndex));
}
