import { LinkBlockView } from '@/features/blocks/link';
import type { EditorBlock } from '@/features/editor/types';

export interface BlockRendererProps {
  block: EditorBlock;
  onBlockClick?: (blockId: string) => void;
}

/**
 * Dispatches a block to its type-specific view component.
 */
export function BlockRenderer({ block, onBlockClick }: BlockRendererProps) {
  if (!block.visible) return null;

  if (block.type === 'link') {
    return (
      <LinkBlockView
        data={{
          title: String(block.data.title ?? ''),
          url: String(block.data.url ?? ''),
          subtitle: String(block.data.subtitle ?? ''),
        }}
        onClick={onBlockClick ? () => onBlockClick(block.id) : undefined}
      />
    );
  }

  return null;
}
