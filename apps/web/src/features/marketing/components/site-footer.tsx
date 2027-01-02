import Link from 'next/link';

/**
 * Shared footer for Linkleaf marketing and legal pages.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-[var(--color-text-muted)] sm:flex-row">
        <p className="font-serif text-base text-[var(--color-text)]">
          Linkleaf{' '}
          <span className="font-sans text-xs text-[var(--color-text-muted)]">
            &middot; Open-source MIT
          </span>
        </p>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/about"
            className="inline-flex min-h-[44px] items-center hover:text-[var(--color-text)]"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center hover:text-[var(--color-text)]"
          >
            Contact
          </Link>
          <Link
            href="/privacy"
            className="inline-flex min-h-[44px] items-center hover:text-[var(--color-text)]"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="inline-flex min-h-[44px] items-center hover:text-[var(--color-text)]"
          >
            Terms
          </Link>
        </nav>
      </div>
    </footer>
  );
}
