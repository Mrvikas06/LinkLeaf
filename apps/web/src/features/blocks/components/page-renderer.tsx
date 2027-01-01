import type { EditorBlock, EditorPageSettings, EditorProfile } from '@/features/editor/types';
import { buildThemeCssVars } from '@/features/themes';
import { cn } from '@/lib/utils/cn';
import { BlockRenderer } from './block-renderer';
import { SocialIconsRow } from './social-icons-row';

export interface PageRendererProps {
  profile: EditorProfile;
  page: EditorPageSettings;
  blocks: EditorBlock[];
  onBlockClick?: (blockId: string) => void;
}

/**
 * Single shared renderer used by both the editor live preview and public /[username] pages.
 */
export function PageRenderer({ profile, page, blocks, onBlockClick }: PageRendererProps) {
  const visibleBlocks = blocks
    .filter((block) => block.visible)
    .sort((a, b) => a.position - b.position);

  const initials = (profile.name.trim()[0] ?? profile.username[0] ?? 'L').toUpperCase();
  const themeVars = buildThemeCssVars({
    theme: page.theme,
    font: page.font,
    corner: page.corner,
  });

  const isCardLayout = page.layout === 'card';

  return (
    <div
      data-theme-name={page.theme}
      data-layout={page.layout}
      style={themeVars}
      className={cn(
        'mx-auto flex w-full max-w-md min-w-0 flex-col items-center text-center text-[var(--color-text)]',
        isCardLayout
          ? 'rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-7 shadow-[var(--shadow-card)] sm:px-6 sm:py-8'
          : 'px-4 py-6 sm:px-5 sm:py-8',
      )}
    >
      {profile.avatar_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={profile.avatar_url}
          alt={`${profile.name || profile.username} avatar`}
          className="h-20 w-20 rounded-full border border-[var(--color-border)] object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-20 w-20 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] font-serif text-3xl"
        >
          {initials}
        </div>
      )}

      <h2
        style={{ fontFamily: 'var(--font-page-title)' }}
        className="mt-4 max-w-full text-[28px] leading-tight font-normal break-words"
      >
        {profile.name || `@${profile.username}`}
      </h2>
      <p className="text-caption mt-1 max-w-full font-mono break-all text-[var(--color-text-muted)]">
        @{profile.username}
      </p>

      {profile.bio && (
        <p className="text-body mt-3 max-w-sm break-words text-[var(--color-text-muted)]">
          {profile.bio}
        </p>
      )}

      <SocialIconsRow socials={profile.socials} />

      <div className="mt-6 w-full space-y-3">
        {visibleBlocks.length === 0 ? (
          <p className="text-small text-[var(--color-text-muted)]">No links published yet.</p>
        ) : (
          visibleBlocks.map((block) => (
            <BlockRenderer
              key={block.id}
              block={block}
              pageId={page.id}
              onBlockClick={onBlockClick}
            />
          ))
        )}
      </div>
    </div>
  );
}
