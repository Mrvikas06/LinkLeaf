import Link from 'next/link';

/**
 * Displays a friendly 404 screen when a username is not claimed or not yet published.
 */
export default function PublicProfileNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-bg)] px-4 py-16 text-center text-[var(--color-text)]">
      <div className="w-full max-w-md rounded-[20px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[0_6px_20px_rgba(0,0,0,0.12)] sm:p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
          404 &middot; Page not found
        </p>
        <h1 className="mt-3 font-serif text-[28px] leading-tight font-normal">
          This Linkleaf page isn&apos;t here yet
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--color-text-muted)]">
          The handle may be unclaimed, misspelled, or still a private draft.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/signup"
            className="inline-flex min-h-[48px] items-center justify-center rounded-[12px] bg-[var(--color-text)] px-5 text-sm font-semibold text-[var(--color-bg)] transition-transform duration-200 ease-out hover:-rotate-[1.5deg] active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            Claim this handle
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center justify-center rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 text-sm font-semibold text-[var(--color-text)] transition-transform duration-200 ease-out hover:-rotate-[1.5deg] active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            Back to Linkleaf
          </Link>
        </div>
      </div>
    </main>
  );
}
