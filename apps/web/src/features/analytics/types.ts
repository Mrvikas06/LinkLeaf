export type DateRangeKey = 'today' | '7d' | '30d' | 'all';

export interface TopLinkStat {
  blockId: string;
  title: string;
  clicks: number;
}

export interface BreakdownStat {
  label: string;
  count: number;
}

export interface AnalyticsSummary {
  range: DateRangeKey;
  views: number;
  uniqueVisitors: number;
  clicks: number;
  ctr: number;
  topLinks: TopLinkStat[];
  referrers: BreakdownStat[];
  countries: BreakdownStat[];
}

export interface AnalyticsEventRecord {
  block_id: string | null;
  type: 'page_view' | 'block_click';
  visitor_hash: string;
  referrer: string | null;
  country: string | null;
  created_at: string | Date;
}
