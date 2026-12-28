import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SocialIconsRow } from './social-icons-row';

describe('SocialIconsRow', () => {
  it('renders only non-empty social links and hides when empty', () => {
    const { container, rerender } = render(<SocialIconsRow socials={{}} />);
    expect(container.firstChild).toBeNull();

    rerender(
      <SocialIconsRow
        socials={{ github: 'https://github.com/ada', email: 'mailto:ada@example.com', x: '' }}
      />,
    );

    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/ada',
    );
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      'mailto:ada@example.com',
    );
    expect(screen.queryByRole('link', { name: 'X / Twitter' })).not.toBeInTheDocument();
  });
});
