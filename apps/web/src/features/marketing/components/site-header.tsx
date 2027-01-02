import Link from 'next/link';
import { ThemeToggle } from '@/components/ui';

/**
 * Shared top navigation bar for Linkleaf marketing and legal pages.
 */
export function SiteHeader() {
  return (
    <header className="border-b border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-lg font-medium text-[var(--color-text)] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        >
          <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className="h-7 w-7 shrink-0">
            <rect width="32" height="32" rx="8" fill="#2F6B4F" />
            <path d="M10 22C10 14.5 14.5 9.5 22 9.5C22 17 17 22 10 22Z" fill="#F7F1E3" />
            <path d="M10.5 21.5L19.5 12" stroke="#2F6B4F" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="font-serif text-xl font-normal">Linkleaf</span>
        </Link>

        <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-2 sm:gap-4">
          <Link
            href="/#examples"
            className="inline-flex min-h-[44px] items-center px-2 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
          >
            Examples
          </Link>
          <Link
            href="/#themes"
            className="inline-flex min-h-[44px] items-center px-2 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
          >
            Themes
          </Link>
          <Link
            href="/#faq"
            className="inline-flex min-h-[44px] items-center px-2 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
          >
            FAQ
          </Link>
          <Link
            href="/login"
            className="inline-flex min-h-[44px] items-center px-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
          >
            Log in
          </Link>
          <ThemeToggle />
          <Link
            href="/signup"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[12px] bg-[var(--color-text)] px-4 text-sm font-semibold text-[var(--color-bg)] transition-transform duration-200 ease-out hover:-rotate-[1.5deg] active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            Start free
          </Link>
        </nav>
      </div>
    </header>
  );
}
