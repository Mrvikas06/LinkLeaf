'use client';

import { Button } from '@/components/ui';

export interface UndoDeleteBannerProps {
  title: string;
  onUndo: () => void;
  onDismiss: () => void;
}

/**
 * Accessible banner allowing the creator to restore a recently deleted block.
 */
export function UndoDeleteBanner({ title, onUndo, onDismiss }: UndoDeleteBannerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-button)] border-2 border-[var(--color-text)] bg-[var(--color-surface)] px-4 py-3 shadow-[var(--shadow-card)]"
    >
      <p className="text-small font-medium">
        Removed <span className="font-semibold">{title || 'Untitled block'}</span>
      </p>
      <div className="flex items-center gap-2">
        <Button type="button" size="sm" onClick={onUndo}>
          Undo
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label="Dismiss undo"
          onClick={onDismiss}
        >
          ✕
        </Button>
      </div>
    </div>
  );
}
