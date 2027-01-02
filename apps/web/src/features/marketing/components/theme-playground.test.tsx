import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ThemePlayground } from './theme-playground';

describe('ThemePlayground', () => {
  it('updates live preview and carries chosen design into signup link', () => {
    render(<ThemePlayground />);

    fireEvent.click(screen.getByRole('button', { name: 'Nocturne Sage' }));
    fireEvent.click(screen.getByRole('button', { name: 'Geist Mono' }));
    fireEvent.click(screen.getByRole('button', { name: 'Pill' }));
    fireEvent.click(screen.getByRole('button', { name: 'plain' }));

    expect(screen.getByRole('link', { name: 'Use this design' })).toHaveAttribute(
      'href',
      '/signup?theme=nocturne-sage&font=geist-mono&corner=pill&layout=plain',
    );
  });
});
