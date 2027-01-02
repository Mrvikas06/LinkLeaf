import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { UsernameClaimHero } from './username-claim-hero';

const pushMock = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock }),
}));

describe('UsernameClaimHero', () => {
  it('routes claimed username to /signup with query parameter', () => {
    render(<UsernameClaimHero />);

    fireEvent.change(screen.getByLabelText('Choose your username'), {
      target: { value: 'Maya-Lin' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Claim your page' }));

    expect(pushMock).toHaveBeenCalledWith('/signup?username=maya-lin');
  });
});
