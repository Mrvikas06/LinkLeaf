import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TypographyCornerPicker } from './typography-corner-picker';

describe('TypographyCornerPicker', () => {
  it('switches layout, title font, and corner style', () => {
    const onChangeFont = vi.fn();
    const onChangeCorner = vi.fn();
    const onChangeLayout = vi.fn();

    render(
      <TypographyCornerPicker
        font="newsreader"
        corner="rounded-lg"
        layout="card"
        onChangeFont={onChangeFont}
        onChangeCorner={onChangeCorner}
        onChangeLayout={onChangeLayout}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'plain layout' }));
    expect(onChangeLayout).toHaveBeenCalledWith('plain');

    fireEvent.click(screen.getByRole('button', { name: /Geist Mono/i }));
    expect(onChangeFont).toHaveBeenCalledWith('geist-mono');

    fireEvent.click(screen.getByRole('button', { name: 'Ticket' }));
    expect(onChangeCorner).toHaveBeenCalledWith('ticket');
  });
});
