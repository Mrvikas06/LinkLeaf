import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PublicProfileNotFound from './not-found';

describe('PublicProfileNotFound', () => {
  it('renders 404 heading and recovery links', () => {
    render(<PublicProfileNotFound />);

    expect(screen.getByText(/This Linkleaf page isn't here yet/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Claim this handle' })).toHaveAttribute(
      'href',
      '/signup',
    );
    expect(screen.getByRole('link', { name: 'Back to Linkleaf' })).toHaveAttribute('href', '/');
  });
});
