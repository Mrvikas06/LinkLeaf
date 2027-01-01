import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnalyticsDashboard } from './analytics-dashboard';

describe('AnalyticsDashboard', () => {
  it('renders summary stats, date filters, top links, referrers, and countries', () => {
    render(
      <AnalyticsDashboard
        summary={{
          range: '7d',
          views: 42,
          uniqueVisitors: 30,
          clicks: 12,
          ctr: 28.6,
          topLinks: [{ blockId: 'b1', title: 'Portfolio', clicks: 9 }],
          referrers: [{ label: 'github.com', count: 15 }],
          countries: [{ label: 'US', count: 20 }],
        }}
      />,
    );

    expect(screen.getByText('42')).toBeInTheDocument();
    expect(screen.getByText('30')).toBeInTheDocument();
    expect(screen.getByText('12')).toBeInTheDocument();
    expect(screen.getByText('28.6%')).toBeInTheDocument();
    expect(screen.getByText('Portfolio')).toBeInTheDocument();
    expect(screen.getByText('github.com')).toBeInTheDocument();
    expect(screen.getByText('US')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '30 days' })).toHaveAttribute(
      'href',
      '/analytics?range=30d',
    );
  });

  it('shows empty state when no events exist', () => {
    render(
      <AnalyticsDashboard
        summary={{
          range: 'today',
          views: 0,
          uniqueVisitors: 0,
          clicks: 0,
          ctr: 0,
          topLinks: [],
          referrers: [],
          countries: [],
        }}
      />,
    );

    expect(screen.getByText('No activity yet')).toBeInTheDocument();
  });
});
