import type { LinkBlockData } from './schema';

export interface LinkBlockViewProps {
  data: LinkBlockData;
  onClick?: () => void;
}

/**
 * Shared link block renderer used in both editor preview and public pages.
 */
export function LinkBlockView({ data, onClick }: LinkBlockViewProps) {
  const href = data.url.trim() || '#';
  const isExternal = href.startsWith('http://') || href.startsWith('https://');

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      onClick={onClick}
      className="block min-h-[48px] w-full min-w-0 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-left text-[var(--color-text)] shadow-[var(--shadow-card)] transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] active:translate-y-[1px]"
    >
      <p className="break-words text-base leading-snug font-semibold">
        {data.title || 'Untitled link'}
      </p>
      {data.subtitle && (
        <p className="text-caption mt-0.5 break-words text-[var(--color-text-muted)]">
          {data.subtitle}
        </p>
      )}
    </a>
  );
}
