import type { ImageBlockData } from './schema';

export interface ImageBlockViewProps {
  data: ImageBlockData;
  onClick?: () => void;
}

/**
 * Shared image block renderer with optional link wrapper and caption.
 */
export function ImageBlockView({ data, onClick }: ImageBlockViewProps) {
  const imageUrl = data.imageUrl.trim();
  if (!imageUrl) {
    return (
      <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-left text-sm text-[var(--color-text-muted)]">
        Add an image URL or upload a photo.
      </div>
    );
  }

  const href = data.linkUrl?.trim();
  const isExternal = Boolean(href && (href.startsWith('http://') || href.startsWith('https://')));

  const figure = (
    <figure className="w-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageUrl}
        alt={data.alt || 'Image block'}
        className="max-h-80 w-full bg-[var(--color-surface-raised)] object-cover"
      />
      {data.caption?.trim() ? (
        <figcaption className="px-4 py-2.5 text-left text-sm break-words text-[var(--color-text-muted)]">
          {data.caption}
        </figcaption>
      ) : null}
    </figure>
  );

  if (!href) {
    return figure;
  }

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      onClick={onClick}
      className="block rounded-[var(--radius-card)] transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] active:translate-y-[1px]"
    >
      {figure}
    </a>
  );
}
