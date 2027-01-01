'use client';

import { useId } from 'react';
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
import {
  ContactBlockForm,
  DownloadBlockForm,
  ImageBlockForm,
  LinkBlockForm,
  MusicBlockForm,
  OfferBlockForm,
  PdfResumeBlockForm,
  VideoBlockForm,
  VisualCardBlockForm,
} from '@/features/blocks';
import {
  moveBlockByOffset,
  normalizeBlockPositions,
  reorderBlocks,
} from '@/features/editor/reorder';
import type { EditorBlock } from '@/features/editor/types';
import type { BlockType } from '@/lib/db';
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
  const dndContextId = useId();
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  function handleAddBlock(type: BlockType) {
    const defaults: Record<string, Record<string, unknown>> = {
      link: { title: '', url: 'https://', subtitle: '' },
      visual_card: { title: '', url: 'https://', subtitle: '', imageUrl: '' },
      video: { title: '', url: '' },
      music: { title: '', url: '' },
      image: { imageUrl: '', alt: '', caption: '', linkUrl: '' },
      offer: {
        title: '',
        description: '',
        badge: '',
        code: '',
        ctaLabel: 'Claim offer',
        url: 'https://',
      },
      pdf_resume: { title: 'Resume (PDF)', subtitle: '', fileUrl: '' },
      download: {
        title: '',
        description: '',
        buttonLabel: 'Email me the file',
        fileKey: '',
        fileName: '',
      },
      contact: {
        heading: 'Send me a note',
        description: '',
        submitLabel: 'Send message',
        successMessage: 'Thanks! Your message has been sent.',
      },
    };

    const newBlock: EditorBlock = {
      id: crypto.randomUUID(),
      type,
      position: blocks.length,
      visible: true,
      data: defaults[type] ?? {},
    };
    onChange([...blocks, newBlock]);
  }

  function handleUpdateBlock(id: string, nextData: Record<string, unknown>) {
    onChange(blocks.map((block) => (block.id === id ? { ...block, data: nextData } : block)));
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
        <div className="flex flex-wrap gap-2">
          <Button type="button" size="sm" onClick={() => handleAddBlock('link')}>
            + Add link
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => handleAddBlock('visual_card')}
          >
            + Visual card
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => handleAddBlock('video')}
          >
            + Video
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => handleAddBlock('music')}
          >
            + Music
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => handleAddBlock('image')}
          >
            + Image
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => handleAddBlock('offer')}
          >
            + Offer
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => handleAddBlock('pdf_resume')}
          >
            + PDF Resume
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => handleAddBlock('download')}
          >
            + Download
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => handleAddBlock('contact')}
          >
            + Contact
          </Button>
        </div>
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
          id={dndContextId}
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
                  {block.type === 'visual_card' && (
                    <VisualCardBlockForm
                      data={{
                        title: String(block.data.title ?? ''),
                        url: String(block.data.url ?? ''),
                        subtitle: String(block.data.subtitle ?? ''),
                        imageUrl: String(block.data.imageUrl ?? ''),
                      }}
                      onChange={(nextData) => handleUpdateBlock(block.id, nextData)}
                    />
                  )}
                  {block.type === 'video' && (
                    <VideoBlockForm
                      data={{
                        title: String(block.data.title ?? ''),
                        url: String(block.data.url ?? ''),
                      }}
                      onChange={(nextData) => handleUpdateBlock(block.id, nextData)}
                    />
                  )}
                  {block.type === 'music' && (
                    <MusicBlockForm
                      data={{
                        title: String(block.data.title ?? ''),
                        url: String(block.data.url ?? ''),
                      }}
                      onChange={(nextData) => handleUpdateBlock(block.id, nextData)}
                    />
                  )}
                  {block.type === 'image' && (
                    <ImageBlockForm
                      data={{
                        imageUrl: String(block.data.imageUrl ?? ''),
                        alt: String(block.data.alt ?? ''),
                        caption: String(block.data.caption ?? ''),
                        linkUrl: String(block.data.linkUrl ?? ''),
                      }}
                      onChange={(nextData) => handleUpdateBlock(block.id, nextData)}
                    />
                  )}
                  {block.type === 'offer' && (
                    <OfferBlockForm
                      data={{
                        title: String(block.data.title ?? ''),
                        description: String(block.data.description ?? ''),
                        badge: String(block.data.badge ?? ''),
                        code: String(block.data.code ?? ''),
                        ctaLabel: String(block.data.ctaLabel ?? 'Claim offer'),
                        url: String(block.data.url ?? ''),
                      }}
                      onChange={(nextData) => handleUpdateBlock(block.id, nextData)}
                    />
                  )}
                  {block.type === 'pdf_resume' && (
                    <PdfResumeBlockForm
                      data={{
                        title: String(block.data.title ?? ''),
                        subtitle: String(block.data.subtitle ?? ''),
                        fileUrl: String(block.data.fileUrl ?? ''),
                      }}
                      onChange={(nextData) => handleUpdateBlock(block.id, nextData)}
                    />
                  )}
                  {block.type === 'download' && (
                    <DownloadBlockForm
                      data={{
                        title: String(block.data.title ?? ''),
                        description: String(block.data.description ?? ''),
                        buttonLabel: String(block.data.buttonLabel ?? 'Email me the file'),
                        fileKey: String(block.data.fileKey ?? ''),
                        fileName: String(block.data.fileName ?? ''),
                      }}
                      onChange={(nextData) => handleUpdateBlock(block.id, nextData)}
                    />
                  )}
                  {block.type === 'contact' && (
                    <ContactBlockForm
                      data={{
                        heading: String(block.data.heading ?? ''),
                        description: String(block.data.description ?? ''),
                        submitLabel: String(block.data.submitLabel ?? 'Send message'),
                        successMessage: String(
                          block.data.successMessage ?? 'Thanks! Your message has been sent.',
                        ),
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
