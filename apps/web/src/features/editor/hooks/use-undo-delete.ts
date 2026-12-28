'use client';

import * as React from 'react';
import { normalizeBlockPositions } from '@/features/editor/reorder';
import type { EditorBlock } from '@/features/editor/types';

export interface DeletedBlockEntry {
  block: EditorBlock;
  index: number;
}

/**
 * Tracks the most recently deleted block and restores it at its original index.
 */
export function useUndoDelete(timeoutMs = 8000) {
  const [deleted, setDeleted] = React.useState<DeletedBlockEntry | null>(null);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = React.useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setDeleted(null);
  }, []);

  const recordDelete = React.useCallback(
    (block: EditorBlock, index: number) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      setDeleted({ block, index });
      timerRef.current = setTimeout(() => {
        setDeleted(null);
        timerRef.current = null;
      }, timeoutMs);
    },
    [timeoutMs],
  );

  const restore = React.useCallback(
    (currentBlocks: EditorBlock[]): EditorBlock[] => {
      if (!deleted) return currentBlocks;
      const clampedIndex = Math.max(0, Math.min(deleted.index, currentBlocks.length));
      const next = [...currentBlocks];
      next.splice(clampedIndex, 0, deleted.block);
      clear();
      return normalizeBlockPositions(next);
    },
    [deleted, clear],
  );

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return { deleted, recordDelete, restore, clear };
}
