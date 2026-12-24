import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

/**
 * Editorial text input with accessible label, hint, error, and 44px+ touch target.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ id, label, hint, error, className, disabled, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const hintId = hint ? `${inputId}-hint` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-small font-medium text-[var(--color-text)]">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          className={cn(
            'min-h-[44px] w-full rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2.5 text-base text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]',
            'transition-colors duration-200 ease-out hover:border-[var(--color-text-muted)]',
            'focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
            'disabled:cursor-not-allowed disabled:bg-[var(--color-surface-raised)] disabled:opacity-60',
            error && 'border-2 border-[var(--color-error)] hover:border-[var(--color-error)]',
            className,
          )}
          {...props}
        />
        {hint && (
          <p id={hintId} className="text-caption text-[var(--color-text-muted)]">
            {hint}
          </p>
        )}
        {error && (
          <p
            id={errorId}
            role="alert"
            className="text-caption font-medium text-[var(--color-error)]"
          >
            {error}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
