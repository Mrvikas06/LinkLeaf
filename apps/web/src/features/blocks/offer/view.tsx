import type { OfferBlockData } from './schema';

export interface OfferBlockViewProps {
  data: OfferBlockData;
  onClick?: () => void;
}

/**
 * Shared offer card renderer highlighting a promotion, optional code, and call-to-action.
 */
export function OfferBlockView({ data, onClick }: OfferBlockViewProps) {
  const href = data.url.trim() || '#';
  const isExternal = href.startsWith('http://') || href.startsWith('https://');
  const ctaLabel = data.ctaLabel?.trim() || 'Claim offer';

  return (
    <div className="w-full rounded-[var(--radius-card)] border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-4 text-left text-[var(--color-text)] shadow-[var(--shadow-emphasis)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-serif text-lg leading-snug font-normal break-words">
          {data.title || 'Special offer'}
        </p>
        {data.badge?.trim() ? (
          <span className="inline-flex rounded-[var(--radius-pill)] bg-[var(--color-accent)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-on-accent)]">
            {data.badge}
          </span>
        ) : null}
      </div>

      {data.description?.trim() ? (
        <p className="text-small mt-1.5 break-words text-[var(--color-text-muted)]">
          {data.description}
        </p>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        {data.code?.trim() ? (
          <span className="rounded-[10px] border border-dashed border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--color-text)]">
            Code: {data.code}
          </span>
        ) : (
          <span />
        )}

        <a
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          onClick={onClick}
          className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-button)] bg-[var(--color-text)] px-4 text-sm font-semibold text-[var(--color-bg)] transition-transform duration-200 ease-out hover:-rotate-[1.5deg] active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        >
          {ctaLabel}
        </a>
      </div>
    </div>
  );
}
