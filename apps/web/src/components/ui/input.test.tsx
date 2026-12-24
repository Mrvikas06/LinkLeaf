import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Input } from './input';
import { Textarea } from './textarea';

describe('Input and Textarea', () => {
  it('associates label, hint, and error message with Input', () => {
    render(
      <Input label="Username" hint="Letters and hyphens only" error="Username is already taken" />,
    );

    const input = screen.getByLabelText('Username');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('Letters and hyphens only')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Username is already taken');
  });

  it('supports disabled state on Textarea', () => {
    render(<Textarea label="Bio" disabled error="Bio is too long" />);

    const textarea = screen.getByLabelText('Bio');
    expect(textarea).toBeDisabled();
    expect(textarea).toHaveAttribute('aria-invalid', 'true');
  });
});
