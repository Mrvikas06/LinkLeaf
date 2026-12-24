'use client';

import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export type ToastVariant = 'info' | 'success' | 'error';

export interface ToastProps {
  message: string;
  variant?: ToastVariant;
  onDismiss?: () => void;
  className?: string;
}

const VARIANT_CLASSES: Record<ToastVariant, string> = {
  info: 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)]',
  success: 'border-[var(--color-success)] bg-[var(--color-surface)] text-[var(--color-success)]',
  error: 'border-[var(--color-error)] bg-[var(--color-surface)] text-[var(--color-error)]',
};

/**
 * Accessible toast notification with live region announcement and dismiss control.
 */
export function Toast({ message, variant = 'info', onDismiss, className }: ToastProps) {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      aria-live={variant === 'error' ? 'assertive' : 'polite'}
      className={cn(
        'flex items-center justify-between gap-4 rounded-[var(--radius-button)] border-2 px-4 py-3 shadow-[var(--shadow-card)]',
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      <p className="text-small font-medium">{message}</p>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius-input)] text-sm font-semibold text-current transition-transform duration-200 ease-out hover:-rotate-[1.5deg] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        >
          ✕
        </button>
      )}
    </div>
  );
}
