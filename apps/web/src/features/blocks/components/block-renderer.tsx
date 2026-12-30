import { ImageBlockView } from '@/features/blocks/image';
import { LinkBlockView } from '@/features/blocks/link';
import { MusicBlockView } from '@/features/blocks/music';
import { OfferBlockView } from '@/features/blocks/offer';
import { VideoBlockView } from '@/features/blocks/video';
import { VisualCardBlockView } from '@/features/blocks/visual_card';
import type { EditorBlock } from '@/features/editor/types';

export interface BlockRendererProps {
  block: EditorBlock;
  onBlockClick?: (blockId: string) => void;
}

/**
 * Dispatches a visible block to its type-specific view component.
 */
export function BlockRenderer({ block, onBlockClick }: BlockRendererProps) {
  if (!block.visible) return null;

  const handleClick = onBlockClick ? () => onBlockClick(block.id) : undefined;

  switch (block.type) {
    case 'link':
      return (
        <LinkBlockView
          data={{
            title: String(block.data.title ?? ''),
            url: String(block.data.url ?? ''),
            subtitle: String(block.data.subtitle ?? ''),
          }}
          onClick={handleClick}
        />
      );
    case 'visual_card':
      return (
        <VisualCardBlockView
          data={{
            title: String(block.data.title ?? ''),
            url: String(block.data.url ?? ''),
            subtitle: String(block.data.subtitle ?? ''),
            imageUrl: String(block.data.imageUrl ?? ''),
          }}
          onClick={handleClick}
        />
      );
    case 'video':
      return (
        <VideoBlockView
          data={{
            title: String(block.data.title ?? ''),
            url: String(block.data.url ?? ''),
          }}
        />
      );
    case 'music':
      return (
        <MusicBlockView
          data={{
            title: String(block.data.title ?? ''),
            url: String(block.data.url ?? ''),
          }}
        />
      );
    case 'image':
      return (
        <ImageBlockView
          data={{
            imageUrl: String(block.data.imageUrl ?? ''),
            alt: String(block.data.alt ?? ''),
            caption: String(block.data.caption ?? ''),
            linkUrl: String(block.data.linkUrl ?? ''),
          }}
          onClick={handleClick}
        />
      );
    case 'offer':
      return (
        <OfferBlockView
          data={{
            title: String(block.data.title ?? ''),
            description: String(block.data.description ?? ''),
            badge: String(block.data.badge ?? ''),
            code: String(block.data.code ?? ''),
            ctaLabel: String(block.data.ctaLabel ?? 'Claim offer'),
            url: String(block.data.url ?? ''),
          }}
          onClick={handleClick}
        />
      );
    default:
      return null;
  }
}
