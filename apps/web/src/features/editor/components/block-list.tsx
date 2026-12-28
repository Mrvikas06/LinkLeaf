'use client';

import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Button, Card } from '@/components/ui';
import { LinkBlockForm, type LinkBlockData } from '@/features/blocks';
import {
  moveBlockByOffset,
  normalizeBlockPositions,
  reorderBlocks,
} from '@/features/editor/reorder';
import type { EditorBlock } from '@/features/editor/types';
import { SortableBlockCard } from './sortable-block-card';

export interface BlockListProps {
  blocks: EditorBlock[];
  onChange: (nextBlocks: EditorBlock[]) => void;
  onDeleteBlock?: (block: EditorBlock, index: number) => void;
}

/**
 * Drag-and-drop and keyboard-sortable list of editor blocks.
 */
export function BlockList({ blocks, onChange, onDeleteBlock }: BlockListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  function handleAddLink() {
    const newBlock: EditorBlock = {
      id: crypto.randomUUID(),
      type: 'link',
      position: blocks.length,
      visible: true,
      data: { title: '', url: 'https://', subtitle: '' },
    };
    onChange([...blocks, newBlock]);
  }

  function handleUpdateBlock(id: string, nextData: LinkBlockData) {
    onChange(
      blocks.map((block) =>
        block.id === id ? { ...block, data: nextData as Record<string, unknown> } : block,
      ),
    );
  }

  function handleToggleVisible(id: string) {
    onChange(
      blocks.map((block) => (block.id === id ? { ...block, visible: !block.visible } : block)),
    );
  }

  function handleDelete(block: EditorBlock, index: number) {
    const remaining = normalizeBlockPositions(blocks.filter((item) => item.id !== block.id));
    onChange(remaining);
    onDeleteBlock?.(block, index);
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    onChange(reorderBlocks(blocks, String(active.id), String(over.id)));
  }

  const allHidden = blocks.length > 0 && blocks.every((b) => !b.visible);

  return (
    <section aria-label="Links and blocks" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-h3">Links</h2>
          <p className="text-small text-[var(--color-text-muted)]">
            Drag, use arrow buttons, hide, or delete blocks.
          </p>
        </div>
        <Button type="button" onClick={handleAddLink}>
          + Add link
        </Button>
      </div>

      {allHidden && (
        <Card variant="raised">
          <p className="text-small text-[var(--color-text-muted)]">
            All blocks are currently hidden from your public page. Click Show on any block to make
            it visible.
          </p>
        </Card>
      )}

      {blocks.length === 0 ? (
        <Card variant="raised" className="text-center">
          <p className="text-body font-medium">No links yet</p>
          <p className="text-small mt-1 text-[var(--color-text-muted)]">
            Add your first link to see it appear in the live phone preview.
          </p>
        </Card>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
          accessibility={{
            announcements: {
              onDragStart: ({ active }) => `Picked up block ${String(active.id)}.`,
              onDragOver: ({ active, over }) =>
                over
                  ? `Block ${String(active.id)} moved over ${String(over.id)}.`
                  : `Block ${String(active.id)} is no longer over a drop target.`,
              onDragEnd: ({ active, over }) =>
                over
                  ? `Block ${String(active.id)} dropped over ${String(over.id)}.`
                  : `Block ${String(active.id)} drag cancelled.`,
              onDragCancel: ({ active }) => `Dragging block ${String(active.id)} cancelled.`,
            },
          }}
        >
          <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-4">
              {blocks.map((block, index) => (
                <SortableBlockCard
                  key={block.id}
                  block={block}
                  index={index}
                  total={blocks.length}
                  onMoveUp={() => onChange(moveBlockByOffset(blocks, block.id, -1))}
                  onMoveDown={() => onChange(moveBlockByOffset(blocks, block.id, 1))}
                  onToggleVisible={() => handleToggleVisible(block.id)}
                  onDelete={() => handleDelete(block, index)}
                >
                  {block.type === 'link' && (
                    <LinkBlockForm
                      data={{
                        title: String(block.data.title ?? ''),
                        url: String(block.data.url ?? ''),
                        subtitle: String(block.data.subtitle ?? ''),
                      }}
                      onChange={(nextData) => handleUpdateBlock(block.id, nextData)}
                    />
                  )}
                </SortableBlockCard>
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </section>
  );
}
