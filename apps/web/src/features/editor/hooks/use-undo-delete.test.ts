import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { EditorBlock } from '@/features/editor/types';
import { useUndoDelete } from './use-undo-delete';

const makeBlock = (id: string, position: number): EditorBlock => ({
  id,
  type: 'link',
  position,
  visible: true,
  data: { title: id, url: 'https://example.com', subtitle: '' },
});

describe('useUndoDelete', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('restores a deleted block at its original index and auto-expires', () => {
    const { result } = renderHook(() => useUndoDelete(5000));
    const b1 = makeBlock('b1', 0);
    const b2 = makeBlock('b2', 1);
    const b3 = makeBlock('b3', 2);

    act(() => {
      result.current.recordDelete(b2, 1);
    });

    expect(result.current.deleted?.block.id).toBe('b2');

    let restored: EditorBlock[] = [];
    act(() => {
      restored = result.current.restore([b1, b3]);
    });

    expect(restored.map((b) => [b.id, b.position])).toEqual([
      ['b1', 0],
      ['b2', 1],
      ['b3', 2],
    ]);
    expect(result.current.deleted).toBeNull();

    act(() => {
      result.current.recordDelete(b1, 0);
      vi.advanceTimersByTime(5000);
    });
    expect(result.current.deleted).toBeNull();
  });
});
