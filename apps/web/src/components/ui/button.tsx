import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'md' | 'sm';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  error?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-[var(--color-text)] text-[var(--color-bg)] border border-transparent',
  secondary:
    'bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]',
  ghost: 'bg-transparent text-[var(--color-text)] border border-transparent',
  danger: 'bg-[var(--color-error)] text-[var(--color-on-accent)] border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'h-12 min-h-[48px] px-5 text-base',
  sm: 'min-h-[44px] px-4 text-sm',
};

/**
 * Editorial button supporting Section 5 variants and accessible touch targets.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      type = 'button',
      loading = false,
      error = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const isDisabled = Boolean(disabled || loading);

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        data-error={error ? 'true' : undefined}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] font-semibold',
          'transition-transform duration-200 ease-out hover:-rotate-[1.5deg] active:translate-y-[1px]',
          'focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
          'disabled:pointer-events-none disabled:opacity-50',
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          error && 'border-2 border-[var(--color-error)] text-[var(--color-error)]',
          className,
        )}
        {...props}
      >
        {loading && (
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
        )}
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
