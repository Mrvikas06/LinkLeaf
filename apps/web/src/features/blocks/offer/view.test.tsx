import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { OfferBlockView } from './view';

describe('OfferBlockView', () => {
  it('renders offer title, badge, promo code, and CTA link', () => {
    render(
      <OfferBlockView
        data={{
          title: 'Zine Bundle',
          description: 'Includes all 3 issues.',
          badge: '25% OFF',
          code: 'ZINE25',
          ctaLabel: 'Get bundle',
          url: 'https://example.com/bundle',
        }}
      />,
    );

    expect(screen.getByText('Zine Bundle')).toBeInTheDocument();
    expect(screen.getByText('25% OFF')).toBeInTheDocument();
    expect(screen.getByText('Code: ZINE25')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Get bundle' })).toHaveAttribute(
      'href',
      'https://example.com/bundle',
    );
  });
});
