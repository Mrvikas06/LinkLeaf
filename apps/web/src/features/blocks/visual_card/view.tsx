import type { VisualCardBlockData } from './schema';

export interface VisualCardBlockViewProps {
  data: VisualCardBlockData;
  onClick?: () => void;
}

/**
 * Shared visual card renderer displaying an optional cover image, title, and subtitle.
 */
export function VisualCardBlockView({ data, onClick }: VisualCardBlockViewProps) {
  const href = data.url.trim() || '#';
  const isExternal = href.startsWith('http://') || href.startsWith('https://');
  const imageUrl = data.imageUrl?.trim();

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      onClick={onClick}
      className="flex min-h-[72px] w-full min-w-0 items-center gap-3.5 overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-left text-[var(--color-text)] shadow-[var(--shadow-card)] transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] active:translate-y-[1px]"
    >
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt={data.title || 'Card thumbnail'}
          className="h-16 w-16 shrink-0 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-raised)] object-cover"
        />
      ) : null}

      <div className="min-w-0 flex-1">
        <p className="break-words text-base leading-snug font-semibold">
          {data.title || 'Untitled card'}
        </p>
        {data.subtitle ? (
          <p className="text-caption mt-0.5 line-clamp-2 break-words text-[var(--color-text-muted)]">
            {data.subtitle}
          </p>
        ) : null}
      </div>
    </a>
  );
}
