import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { OnboardingFlow } from './onboarding-flow';

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    refresh: vi.fn(),
  }),
}));

describe('OnboardingFlow', () => {
  it('blocks reserved usernames before calling the API', async () => {
    render(<OnboardingFlow defaultEmail="ada@example.com" />);

    fireEvent.change(screen.getByLabelText('Claim your username'), {
      target: { value: 'editor' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/reserved/i);
    });
  });

  it('advances through template and profile steps when username is available', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ available: true, username: 'ada-lovelace' }),
    });
    vi.stubGlobal('fetch', fetchMock);

    render(<OnboardingFlow />);

    fireEvent.change(screen.getByLabelText('Claim your username'), {
      target: { value: 'ada-lovelace' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));

    await waitFor(() => {
      expect(screen.getByText('Step 2 of 4')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    expect(screen.getByText('Step 3 of 4')).toBeInTheDocument();

    vi.unstubAllGlobals();
  });
});
