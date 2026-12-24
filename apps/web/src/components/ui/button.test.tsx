import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from './button';

describe('Button', () => {
  it('renders primary and secondary variants', () => {
    const { rerender } = render(<Button>Publish</Button>);
    expect(screen.getByRole('button', { name: 'Publish' })).toBeInTheDocument();

    rerender(<Button variant="secondary">Preview</Button>);
    expect(screen.getByRole('button', { name: 'Preview' })).toBeInTheDocument();
  });

  it('disables button and sets aria-busy when loading', () => {
    render(<Button loading>Saving</Button>);
    const button = screen.getByRole('button', { name: 'Saving' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
  });

  it('exposes error state attribute when error is true', () => {
    render(<Button error>Retry</Button>);
    const button = screen.getByRole('button', { name: 'Retry' });
    expect(button).toHaveAttribute('data-error', 'true');
  });
});
