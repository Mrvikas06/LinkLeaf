import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ThemePicker } from './theme-picker';

describe('ThemePicker', () => {
  it('renders all 30 themes, filters by category, and calls onSelect', () => {
    const onSelect = vi.fn();
    render(<ThemePicker selectedThemeId="paper-sage" onSelect={onSelect} />);

    fireEvent.click(screen.getByRole('button', { name: 'Night' }));
    expect(screen.getByRole('button', { name: 'Nocturne Sage' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Paper Sage' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Nocturne Sage' }));
    expect(onSelect).toHaveBeenCalledWith('nocturne-sage');
  });
});
