import Link from 'next/link';
import { ThemeToggle } from '@/components/ui';
import { SignOutButton } from '@/features/auth/components/sign-out-button';
import { requireUser } from '@/features/auth/server';

export const dynamic = 'force-dynamic';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="container-editorial flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
          <nav aria-label="Workspace navigation" className="flex flex-wrap items-center gap-4">
            <Link href="/editor" className="font-serif text-xl font-normal">
              Linkleaf
            </Link>
            <Link href="/editor" className="text-small font-medium hover:underline">
              Editor
            </Link>
            <Link href="/analytics" className="text-small font-medium hover:underline">
              Analytics
            </Link>
            <Link href="/inbox" className="text-small font-medium hover:underline">
              Inbox
            </Link>
            <Link href="/settings" className="text-small font-medium hover:underline">
              Settings
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <span className="text-caption hidden text-[var(--color-text-muted)] sm:inline">
              {user.email}
            </span>
            <ThemeToggle />
            <SignOutButton />
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}
