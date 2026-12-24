import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Modal } from './modal';

describe('Modal', () => {
  it('renders dialog when open and closes on Escape', () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Edit block" error="Save failed">
        <p>Block form</p>
      </Modal>,
    );

    expect(screen.getByRole('dialog', { name: 'Edit block' })).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Save failed');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not render when closed', () => {
    render(
      <Modal open={false} onClose={vi.fn()} title="Hidden modal">
        <p>Hidden</p>
      </Modal>,
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
