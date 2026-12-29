/**
 * Loading skeleton for public profile pages matching the centered card layout.
 */
export default function PublicProfileLoading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading profile"
      className="min-h-screen bg-[var(--color-bg)] px-4 py-8 sm:px-6 sm:py-12"
    >
      <div className="mx-auto flex w-full max-w-md flex-col items-center px-5 py-8">
        <div className="h-20 w-20 animate-pulse rounded-full bg-[var(--color-surface-raised)]" />
        <div className="mt-4 h-7 w-40 animate-pulse rounded-[10px] bg-[var(--color-surface-raised)]" />
        <div className="mt-2 h-4 w-24 animate-pulse rounded-[10px] bg-[var(--color-surface-raised)]" />
        <div className="mt-4 h-12 w-full max-w-xs animate-pulse rounded-[10px] bg-[var(--color-surface-raised)]" />

        <div className="mt-8 w-full space-y-3">
          <div className="h-14 w-full animate-pulse rounded-[12px] bg-[var(--color-surface)]" />
          <div className="h-14 w-full animate-pulse rounded-[12px] bg-[var(--color-surface)]" />
          <div className="h-14 w-full animate-pulse rounded-[12px] bg-[var(--color-surface)]" />
        </div>
      </div>
    </main>
  );
}
