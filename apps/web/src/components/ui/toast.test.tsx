import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Toast } from './toast';

describe('Toast', () => {
  it('announces status and error messages and calls onDismiss', () => {
    const onDismiss = vi.fn();
    const { rerender } = render(
      <Toast message="Draft saved" variant="success" onDismiss={onDismiss} />,
    );

    expect(screen.getByRole('status')).toHaveTextContent('Draft saved');
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss notification' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);

    rerender(<Toast message="Upload failed" variant="error" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Upload failed');
  });
});
