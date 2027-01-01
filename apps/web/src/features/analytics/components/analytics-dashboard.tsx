import Link from 'next/link';
import { Card } from '@/components/ui';
import { cn } from '@/lib/utils/cn';
import type { AnalyticsSummary, DateRangeKey } from '../types';

export interface AnalyticsDashboardProps {
  summary: AnalyticsSummary;
}

const RANGE_OPTIONS: Array<{ key: DateRangeKey; label: string }> = [
  { key: 'today', label: 'Today' },
  { key: '7d', label: '7 days' },
  { key: '30d', label: '30 days' },
  { key: 'all', label: 'All time' },
];

/**
 * Privacy-first analytics dashboard showing views, unique visitors, clicks, top links, referrers, and countries.
 */
export function AnalyticsDashboard({ summary }: AnalyticsDashboardProps) {
  const hasData = summary.views > 0 || summary.clicks > 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-[32px] leading-tight font-normal text-[var(--color-text)]">
            Analytics
          </h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            No cookies or stored IPs — daily rotating salted hashes with bot filtering.
          </p>
        </div>

        <nav aria-label="Date range filter" className="flex flex-wrap gap-2">
          {RANGE_OPTIONS.map((option) => (
            <Link
              key={option.key}
              href={`/analytics?range=${option.key}`}
              aria-current={summary.range === option.key ? 'page' : undefined}
              className={cn(
                'inline-flex min-h-[44px] items-center justify-center rounded-full border px-4 text-xs font-semibold transition-colors focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                summary.range === option.key
                  ? 'border-[var(--color-text)] bg-[var(--color-text)] text-[var(--color-bg)]'
                  : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-raised)]',
              )}
            >
              {option.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Card>
          <p className="text-xs font-medium text-[var(--color-text-muted)]">Views</p>
          <p className="mt-1 font-serif text-3xl font-normal text-[var(--color-text)]">
            {summary.views}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-medium text-[var(--color-text-muted)]">Unique visitors</p>
          <p className="mt-1 font-serif text-3xl font-normal text-[var(--color-text)]">
            {summary.uniqueVisitors}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-medium text-[var(--color-text-muted)]">Clicks</p>
          <p className="mt-1 font-serif text-3xl font-normal text-[var(--color-text)]">
            {summary.clicks}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-medium text-[var(--color-text-muted)]">Click rate</p>
          <p className="mt-1 font-serif text-3xl font-normal text-[var(--color-text)]">
            {summary.ctr}%
          </p>
        </Card>
      </div>

      {!hasData ? (
        <Card variant="raised" className="text-center">
          <p className="text-base font-medium text-[var(--color-text)]">No activity yet</p>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            Share your published Linkleaf page to start seeing views, clicks, and referrers.
          </p>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="space-y-3">
            <h2 className="font-serif text-xl font-normal text-[var(--color-text)]">Top links</h2>
            {summary.topLinks.length === 0 ? (
              <p className="text-sm text-[var(--color-text-muted)]">No link clicks yet.</p>
            ) : (
              <ul className="space-y-2">
                {summary.topLinks.map((item) => (
                  <li
                    key={item.blockId}
                    className="flex items-center justify-between gap-2 text-sm"
                  >
                    <span className="truncate text-[var(--color-text)]">{item.title}</span>
                    <span className="font-mono text-xs text-[var(--color-text-muted)]">
                      {item.clicks}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className="space-y-3">
            <h2 className="font-serif text-xl font-normal text-[var(--color-text)]">Referrers</h2>
            {summary.referrers.length === 0 ? (
              <p className="text-sm text-[var(--color-text-muted)]">No referrers yet.</p>
            ) : (
              <ul className="space-y-2">
                {summary.referrers.map((item) => (
                  <li key={item.label} className="flex items-center justify-between gap-2 text-sm">
                    <span className="truncate text-[var(--color-text)]">{item.label}</span>
                    <span className="font-mono text-xs text-[var(--color-text-muted)]">
                      {item.count}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className="space-y-3">
            <h2 className="font-serif text-xl font-normal text-[var(--color-text)]">Countries</h2>
            {summary.countries.length === 0 ? (
              <p className="text-sm text-[var(--color-text-muted)]">No country data yet.</p>
            ) : (
              <ul className="space-y-2">
                {summary.countries.map((item) => (
                  <li key={item.label} className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-mono text-xs text-[var(--color-text)]">{item.label}</span>
                    <span className="font-mono text-xs text-[var(--color-text-muted)]">
                      {item.count}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
