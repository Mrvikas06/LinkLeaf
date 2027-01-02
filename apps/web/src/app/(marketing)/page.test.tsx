import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import HomePage from './page';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

vi.mock('@/components/ui', async () => {
  const actual = await vi.importActual<typeof import('@/components/ui')>('@/components/ui');
  return {
    ...actual,
    ThemeToggle: () => <button type="button">Toggle theme</button>,
  };
});

describe('HomePage', () => {
  it('renders hero, persona examples, theme playground, and FAQ', () => {
    render(<HomePage />);

    expect(
      screen.getByRole('heading', { level: 1, name: /One calm page for everything you share/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Nadia Okafor' })).toBeInTheDocument();
    expect(screen.getByText('Try a look before you sign up')).toBeInTheDocument();
    expect(screen.getByText('Frequently asked questions')).toBeInTheDocument();
  });
});
