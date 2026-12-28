'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card } from '@/components/ui';
import type { EditorBlock } from '@/features/editor/types';

export interface SortableBlockCardProps {
  block: EditorBlock;
  index: number;
  total: number;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onToggleVisible: () => void;
  onDelete: () => void;
  children: React.ReactNode;
}

/**
 * Sortable block wrapper with drag handle, keyboard up/down controls, hide, and delete.
 */
export function SortableBlockCard({
  block,
  index,
  total,
  onMoveUp,
  onMoveDown,
  onToggleVisible,
  onDelete,
  children,
}: SortableBlockCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: block.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const controlClass =
    'inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 text-xs font-semibold text-[var(--color-text)] transition-transform duration-200 ease-out hover:-rotate-[1.5deg] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:pointer-events-none disabled:opacity-40';

  return (
    <div ref={setNodeRef} style={style} className={isDragging ? 'opacity-70' : undefined}>
      <Card className={!block.visible ? 'opacity-75' : undefined}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={`Drag block ${index + 1}`}
              className={`${controlClass} cursor-grab active:cursor-grabbing`}
              {...attributes}
              {...listeners}
            >
              ⋮⋮
            </button>
            <span className="text-caption font-mono text-[var(--color-text-muted)]">
              #{index + 1} · {block.type}
            </span>
            {!block.visible && (
              <span className="text-caption rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-2.5 py-0.5 text-[var(--color-text-muted)]">
                Hidden from public page
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              aria-label={`Move block ${index + 1} up`}
              disabled={index === 0}
              onClick={onMoveUp}
              className={controlClass}
            >
              ↑
            </button>
            <button
              type="button"
              aria-label={`Move block ${index + 1} down`}
              disabled={index === total - 1}
              onClick={onMoveDown}
              className={controlClass}
            >
              ↓
            </button>
            <button
              type="button"
              aria-pressed={!block.visible}
              aria-label={block.visible ? `Hide block ${index + 1}` : `Show block ${index + 1}`}
              onClick={onToggleVisible}
              className={controlClass}
            >
              {block.visible ? 'Hide' : 'Show'}
            </button>
            <button
              type="button"
              aria-label={`Delete block ${index + 1}`}
              onClick={onDelete}
              className={`${controlClass} border-[var(--color-error)] text-[var(--color-error)]`}
            >
              Delete
            </button>
          </div>
        </div>

        {children}
      </Card>
    </div>
  );
}
