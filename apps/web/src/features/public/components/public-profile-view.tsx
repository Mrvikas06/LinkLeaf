import Link from 'next/link';
import { PageRenderer } from '@/features/blocks/components/page-renderer';
import { buildThemeCssVars } from '@/features/themes';
import type { PublicPageData } from '../types';

export interface PublicProfileViewProps {
  data: PublicPageData;
}

/**
 * Renders a published Linkleaf profile page with mobile-first framing and footer attribution.
 */
export function PublicProfileView({ data }: PublicProfileViewProps) {
  const themeVars = buildThemeCssVars(data.page);

  return (
    <div
      style={themeVars}
      className="min-h-screen overflow-x-hidden bg-[var(--color-bg)] text-[var(--color-text)]"
    >
      <a
        href="#public-profile-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[10px] focus:bg-[var(--color-surface)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-text)] focus:outline-3 focus:outline-[var(--color-accent)]"
      >
        Skip to content
      </a>

      <div className="mx-auto flex min-h-screen w-full max-w-xl flex-col justify-between px-4 py-8 sm:px-6 sm:py-12">
        <main id="public-profile-main" className="w-full min-w-0">
          <PageRenderer profile={data.profile} page={data.page} blocks={data.blocks} />
        </main>

        <footer className="mt-12 pt-6 text-center">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full px-4 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            Made with Linkleaf
          </Link>
        </footer>
      </div>
    </div>
  );
}
