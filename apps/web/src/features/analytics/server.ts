import { withUserContext } from '@/lib/db';
import { aggregateAnalytics, getDateRangeStart } from './aggregate';
import type { AnalyticsEventRecord, AnalyticsSummary, DateRangeKey } from './types';

/**
 * Loads and aggregates analytics events for the authenticated user's page across a date range.
 */
export async function getAnalyticsForUser(
  userId: string,
  range: DateRangeKey,
): Promise<AnalyticsSummary> {
  return withUserContext(userId, async (client) => {
    const pageRes = await client.query<{ id: string }>(
      'SELECT id FROM pages WHERE profile_id = $1 LIMIT 1',
      [userId],
    );
    const pageId = pageRes.rows[0]?.id;
    if (!pageId) {
      return aggregateAnalytics([], new Map(), range);
    }

    const blocksRes = await client.query<{ id: string; data: Record<string, unknown> }>(
      'SELECT id, data FROM blocks WHERE page_id = $1',
      [pageId],
    );
    const blockTitles = new Map<string, string>();
    for (const block of blocksRes.rows) {
      const label = String(block.data.title ?? block.data.heading ?? block.data.alt ?? '').trim();
      if (label) {
        blockTitles.set(block.id, label);
      }
    }

    const start = getDateRangeStart(range);
    const eventsRes = start
      ? await client.query<AnalyticsEventRecord>(
          `SELECT block_id, type, visitor_hash, referrer, country, created_at
           FROM events
           WHERE page_id = $1 AND created_at >= $2`,
          [pageId, start.toISOString()],
        )
      : await client.query<AnalyticsEventRecord>(
          `SELECT block_id, type, visitor_hash, referrer, country, created_at
           FROM events
           WHERE page_id = $1`,
          [pageId],
        );

    return aggregateAnalytics(eventsRes.rows, blockTitles, range);
  });
}
