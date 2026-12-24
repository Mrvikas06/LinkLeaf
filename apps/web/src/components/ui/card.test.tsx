import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Card } from './card';

describe('Card', () => {
  it('renders children across variants', () => {
    render(
      <Card variant="emphasis" data-testid="card">
        Featured link
      </Card>,
    );

    expect(screen.getByTestId('card')).toHaveTextContent('Featured link');
  });

  it('marks disabled and error states', () => {
    render(
      <Card disabled error data-testid="card-state">
        Broken block
      </Card>,
    );

    const card = screen.getByTestId('card-state');
    expect(card).toHaveAttribute('aria-disabled', 'true');
    expect(card).toHaveAttribute('data-error', 'true');
  });
});
