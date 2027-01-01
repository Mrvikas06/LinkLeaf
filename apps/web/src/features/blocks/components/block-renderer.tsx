import { ContactBlockView } from '@/features/blocks/contact';
import { DownloadBlockView } from '@/features/blocks/download';
import { ImageBlockView } from '@/features/blocks/image';
import { LinkBlockView } from '@/features/blocks/link';
import { MusicBlockView } from '@/features/blocks/music';
import { OfferBlockView } from '@/features/blocks/offer';
import { PdfResumeBlockView } from '@/features/blocks/pdf_resume';
import { VideoBlockView } from '@/features/blocks/video';
import { VisualCardBlockView } from '@/features/blocks/visual_card';
import type { EditorBlock } from '@/features/editor/types';

export interface BlockRendererProps {
  block: EditorBlock;
  pageId?: string;
  onBlockClick?: (blockId: string) => void;
}

/**
 * Dispatches a visible block to its type-specific view component.
 */
export function BlockRenderer({ block, pageId = '', onBlockClick }: BlockRendererProps) {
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
    case 'pdf_resume':
      return (
        <PdfResumeBlockView
          data={{
            title: String(block.data.title ?? ''),
            subtitle: String(block.data.subtitle ?? ''),
            fileUrl: String(block.data.fileUrl ?? ''),
          }}
          onClick={handleClick}
        />
      );
    case 'download':
      return (
        <DownloadBlockView
          blockId={block.id}
          data={{
            title: String(block.data.title ?? ''),
            description: String(block.data.description ?? ''),
            buttonLabel: String(block.data.buttonLabel ?? 'Email me the file'),
            fileKey: String(block.data.fileKey ?? ''),
            fileName: String(block.data.fileName ?? ''),
          }}
        />
      );
    case 'contact':
      return (
        <ContactBlockView
          pageId={pageId}
          data={{
            heading: String(block.data.heading ?? ''),
            description: String(block.data.description ?? ''),
            submitLabel: String(block.data.submitLabel ?? 'Send message'),
            successMessage: String(
              block.data.successMessage ?? 'Thanks! Your message has been sent.',
            ),
          }}
        />
      );
    default:
      return null;
  }
}
