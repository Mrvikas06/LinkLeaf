import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HomePage from './page';

describe('HomePage', () => {
  it('renders the Linkleaf heading and tagline', () => {
    render(<HomePage />);

    expect(screen.getByRole('heading', { level: 1, name: 'Linkleaf' })).toBeInTheDocument();
    expect(screen.getByText(/open-source link-in-bio platform/i)).toBeInTheDocument();
  });
});
