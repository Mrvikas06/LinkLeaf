import Link from 'next/link';
import { parseDateRange } from '@/features/analytics/aggregate';
import { AnalyticsDashboard } from '@/features/analytics/components/analytics-dashboard';
import { getAnalyticsForUser } from '@/features/analytics/server';
import { requireUser } from '@/features/auth/server';

export default async function AnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>;
}) {
  const session = await requireUser();
  const params = await searchParams;
  const range = parseDateRange(params.range);
  const summary = await getAnalyticsForUser(session.userId, range);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <div className="mb-6">
        <Link
          href="/editor"
          className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--color-accent)] underline underline-offset-4"
        >
          &larr; Back to editor
        </Link>
      </div>
      <AnalyticsDashboard summary={summary} />
    </main>
  );
}
