import { SOCIAL_PLATFORMS } from '@/features/editor/socials-schema';

export interface SocialIconsRowProps {
  socials: Record<string, string>;
}

/**
 * Renders accessible 44px+ social icon pills for non-empty social URLs.
 */
export function SocialIconsRow({ socials }: SocialIconsRowProps) {
  const entries = SOCIAL_PLATFORMS.map((platform) => ({
    ...platform,
    href: socials[platform.key]?.trim() ?? '',
  })).filter((item) => item.href.length > 0);

  if (entries.length === 0) return null;

  return (
    <nav aria-label="Social links" className="mt-4 flex flex-wrap justify-center gap-2">
      {entries.map((item) => {
        const isExternal = item.href.startsWith('http://') || item.href.startsWith('https://');
        return (
          <a
            key={item.key}
            href={item.href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={item.label}
            className="text-caption inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 font-semibold text-[var(--color-text)] transition-transform duration-200 ease-out hover:-rotate-[1.5deg] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
