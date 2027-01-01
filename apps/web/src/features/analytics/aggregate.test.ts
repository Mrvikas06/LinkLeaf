import { describe, expect, it } from 'vitest';
import { aggregateAnalytics, getDateRangeStart, parseDateRange } from './aggregate';

describe('aggregateAnalytics', () => {
  it('computes accurate views, unique visitors, clicks, CTR, top links, referrers, and countries', () => {
    const titles = new Map([
      ['b1', 'Portfolio'],
      ['b2', 'Newsletter'],
    ]);

    const summary = aggregateAnalytics(
      [
        {
          block_id: null,
          type: 'page_view',
          visitor_hash: 'h1',
          referrer: 'github.com',
          country: 'US',
          created_at: '2026-12-01T10:00:00Z',
        },
        {
          block_id: null,
          type: 'page_view',
          visitor_hash: 'h1',
          referrer: 'github.com',
          country: 'US',
          created_at: '2026-12-01T11:00:00Z',
        },
        {
          block_id: null,
          type: 'page_view',
          visitor_hash: 'h2',
          referrer: null,
          country: 'IN',
          created_at: '2026-12-01T12:00:00Z',
        },
        {
          block_id: 'b1',
          type: 'block_click',
          visitor_hash: 'h1',
          referrer: null,
          country: 'US',
          created_at: '2026-12-01T10:05:00Z',
        },
        {
          block_id: 'b1',
          type: 'block_click',
          visitor_hash: 'h2',
          referrer: null,
          country: 'IN',
          created_at: '2026-12-01T12:05:00Z',
        },
        {
          block_id: 'b2',
          type: 'block_click',
          visitor_hash: 'h2',
          referrer: null,
          country: 'IN',
          created_at: '2026-12-01T12:06:00Z',
        },
      ],
      titles,
      '7d',
    );

    expect(summary.views).toBe(3);
    expect(summary.uniqueVisitors).toBe(2);
    expect(summary.clicks).toBe(3);
    expect(summary.ctr).toBe(100);
    expect(summary.topLinks[0]).toEqual({ blockId: 'b1', title: 'Portfolio', clicks: 2 });
    expect(summary.referrers).toEqual([
      { label: 'github.com', count: 2 },
      { label: 'Direct', count: 1 },
    ]);
    expect(summary.countries).toEqual([
      { label: 'US', count: 2 },
      { label: 'IN', count: 1 },
    ]);
  });

  it('parses date ranges and computes UTC range boundaries', () => {
    expect(parseDateRange('30d')).toBe('30d');
    expect(parseDateRange('invalid')).toBe('7d');

    const now = new Date('2026-12-10T15:30:00.000Z');
    expect(getDateRangeStart('all', now)).toBeNull();
    expect(getDateRangeStart('today', now)?.toISOString()).toBe('2026-12-10T00:00:00.000Z');
    expect(getDateRangeStart('7d', now)?.toISOString()).toBe('2026-12-03T15:30:00.000Z');
  });
});
