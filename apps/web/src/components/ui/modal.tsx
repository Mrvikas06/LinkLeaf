'use client';

import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  error?: string;
  disabled?: boolean;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

/**
 * Accessible modal dialog with Escape key, backdrop dismiss, and error banner support.
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  error,
  disabled = false,
  children,
  footer,
  className,
}: ModalProps) {
  const titleId = React.useId();
  const descriptionId = React.useId();
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && !disabled) {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, disabled, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget && !disabled) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        className={cn(
          'w-full max-w-lg rounded-[var(--radius-card)] border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-6 text-[var(--color-text)] shadow-[var(--shadow-emphasis)] sm:p-[30px]',
          className,
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id={titleId} className="font-serif text-[28px] leading-tight font-normal">
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className="text-small mt-1 text-[var(--color-text-muted)]">
                {description}
              </p>
            )}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            disabled={disabled}
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] text-base font-semibold text-[var(--color-text)] transition-transform duration-200 ease-out hover:-rotate-[1.5deg] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:pointer-events-none disabled:opacity-50"
          >
            ✕
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="text-small mt-4 rounded-[var(--radius-input)] border border-[var(--color-error)] bg-[var(--color-surface-raised)] px-3.5 py-2.5 font-medium text-[var(--color-error)]"
          >
            {error}
          </div>
        )}

        <div className="mt-5">{children}</div>

        {footer && <div className="mt-6 flex flex-wrap justify-end gap-3">{footer}</div>}
      </div>
    </div>
  );
}
