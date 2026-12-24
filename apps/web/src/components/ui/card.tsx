import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export type CardVariant = 'default' | 'emphasis' | 'raised';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  interactive?: boolean;
  disabled?: boolean;
  error?: boolean;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default:
    'bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--shadow-card)]',
  emphasis:
    'bg-[var(--color-surface)] border-2 border-[var(--color-text)] shadow-[var(--shadow-emphasis)]',
  raised: 'bg-[var(--color-surface-raised)] border border-[var(--color-border)]',
};

/**
 * Editorial card container with surface fill, 20px radius, and 2px hover lift.
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = 'default',
      interactive = false,
      disabled = false,
      error = false,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        aria-disabled={disabled || undefined}
        data-error={error ? 'true' : undefined}
        className={cn(
          'rounded-[var(--radius-card)] p-6 text-[var(--color-text)] sm:p-[30px]',
          'transition-transform duration-200 ease-out',
          VARIANT_CLASSES[variant],
          interactive &&
            !disabled &&
            'cursor-pointer hover:-translate-y-0.5 active:translate-y-[1px] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
          disabled && 'pointer-events-none opacity-55',
          error && 'border-2 border-[var(--color-error)]',
          className,
        )}
        {...props}
      />
    );
  },
);

Card.displayName = 'Card';
