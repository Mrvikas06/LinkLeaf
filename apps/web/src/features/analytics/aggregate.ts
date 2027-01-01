import type {
  AnalyticsEventRecord,
  AnalyticsSummary,
  BreakdownStat,
  DateRangeKey,
  TopLinkStat,
} from './types';

/**
 * Validates and normalizes a date range query parameter.
 */
export function parseDateRange(raw: string | null | undefined): DateRangeKey {
  if (raw === 'today' || raw === '7d' || raw === '30d' || raw === 'all') {
    return raw;
  }
  return '7d';
}

/**
 * Computes the UTC start Date for a given range key, or null for 'all'.
 */
export function getDateRangeStart(range: DateRangeKey, now = new Date()): Date | null {
  if (range === 'all') {
    return null;
  }
  const start = new Date(now);
  if (range === 'today') {
    start.setUTCHours(0, 0, 0, 0);
    return start;
  }
  const days = range === '7d' ? 7 : 30;
  start.setUTCDate(start.getUTCDate() - days);
  return start;
}

function toSortedBreakdown(map: Map<string, number>, limit = 10): BreakdownStat[] {
  return [...map.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
    .slice(0, limit);
}

/**
 * Aggregates raw privacy-safe event rows into dashboard summary counts and breakdowns.
 */
export function aggregateAnalytics(
  events: AnalyticsEventRecord[],
  blockTitles: Map<string, string>,
  range: DateRangeKey,
): AnalyticsSummary {
  let views = 0;
  let clicks = 0;
  const uniqueHashes = new Set<string>();
  const linkCounts = new Map<string, number>();
  const referrerCounts = new Map<string, number>();
  const countryCounts = new Map<string, number>();

  for (const event of events) {
    if (event.type === 'page_view') {
      views += 1;
      uniqueHashes.add(event.visitor_hash);
      const refLabel = event.referrer?.trim() || 'Direct';
      referrerCounts.set(refLabel, (referrerCounts.get(refLabel) ?? 0) + 1);
      if (event.country) {
        countryCounts.set(event.country, (countryCounts.get(event.country) ?? 0) + 1);
      }
    } else if (event.type === 'block_click') {
      clicks += 1;
      if (event.block_id) {
        linkCounts.set(event.block_id, (linkCounts.get(event.block_id) ?? 0) + 1);
      }
    }
  }

  const topLinks: TopLinkStat[] = [...linkCounts.entries()]
    .map(([blockId, count]) => ({
      blockId,
      title: blockTitles.get(blockId) || 'Untitled block',
      clicks: count,
    }))
    .sort((a, b) => b.clicks - a.clicks || a.title.localeCompare(b.title))
    .slice(0, 10);

  const ctr = views > 0 ? Math.round((clicks / views) * 1000) / 10 : 0;

  return {
    range,
    views,
    uniqueVisitors: uniqueHashes.size,
    clicks,
    ctr,
    topLinks,
    referrers: toSortedBreakdown(referrerCounts),
    countries: toSortedBreakdown(countryCounts),
  };
}
