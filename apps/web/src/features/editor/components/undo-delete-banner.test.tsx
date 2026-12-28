import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { UndoDeleteBanner } from './undo-delete-banner';

describe('UndoDeleteBanner', () => {
  it('calls onUndo and onDismiss when clicked', () => {
    const onUndo = vi.fn();
    const onDismiss = vi.fn();

    render(<UndoDeleteBanner title="My Newsletter" onUndo={onUndo} onDismiss={onDismiss} />);

    expect(screen.getByRole('status')).toHaveTextContent('Removed My Newsletter');
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(onUndo).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Dismiss undo' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});
