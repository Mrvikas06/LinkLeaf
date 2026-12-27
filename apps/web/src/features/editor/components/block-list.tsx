'use client';

import { Button, Card } from '@/components/ui';
import { LinkBlockForm, type LinkBlockData } from '@/features/blocks';
import type { EditorBlock } from '@/features/editor/types';

export interface BlockListProps {
  blocks: EditorBlock[];
  onChange: (nextBlocks: EditorBlock[]) => void;
}

/**
 * Editable list of blocks with add-link action and empty state.
 */
export function BlockList({ blocks, onChange }: BlockListProps) {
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

  return (
    <section aria-label="Links and blocks" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-h3">Links</h2>
          <p className="text-small text-[var(--color-text-muted)]">
            Add and edit links shown on your page.
          </p>
        </div>
        <Button type="button" onClick={handleAddLink}>
          + Add link
        </Button>
      </div>

      {blocks.length === 0 ? (
        <Card variant="raised" className="text-center">
          <p className="text-body font-medium">No links yet</p>
          <p className="text-small mt-1 text-[var(--color-text-muted)]">
            Add your first link to see it appear in the live phone preview.
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {blocks.map((block, index) => (
            <Card key={block.id}>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-caption font-mono text-[var(--color-text-muted)]">
                  #{index + 1} · {block.type}
                </span>
                {!block.visible && (
                  <span className="text-caption text-[var(--color-text-muted)]">Hidden</span>
                )}
              </div>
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
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
