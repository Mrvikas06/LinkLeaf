'use client';

import { CORNER_STYLES, TITLE_FONTS } from '@/features/themes';
import type { PageLayout } from '@/lib/db';
import { cn } from '@/lib/utils/cn';

export interface TypographyCornerPickerProps {
  font: string;
  corner: string;
  layout: PageLayout;
  onChangeFont: (font: string) => void;
  onChangeCorner: (corner: string) => void;
  onChangeLayout: (layout: PageLayout) => void;
}

/**
 * Controls for selecting title font (3), corner style (20), and page layout (plain or card).
 */
export function TypographyCornerPicker({
  font,
  corner,
  layout,
  onChangeFont,
  onChangeCorner,
  onChangeLayout,
}: TypographyCornerPickerProps) {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-medium text-[var(--color-text)]">Page layout</p>
        <div className="mt-2 grid grid-cols-2 gap-2.5">
          {(['card', 'plain'] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => onChangeLayout(option)}
              aria-pressed={layout === option}
              className={cn(
                'min-h-[44px] rounded-[12px] border px-3 text-sm font-semibold capitalize transition-colors focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                layout === option
                  ? 'border-[var(--color-text)] bg-[var(--color-text)] text-[var(--color-bg)]'
                  : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-raised)]',
              )}
            >
              {option} layout
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-[var(--color-text)]">Title font</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {TITLE_FONTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeFont(item.id)}
              aria-pressed={font === item.id}
              className={cn(
                'flex min-h-[56px] flex-col items-start justify-center rounded-[12px] border px-3 py-2 text-left transition-colors focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                font === item.id
                  ? 'border-[var(--color-text)] bg-[var(--color-text)] text-[var(--color-bg)]'
                  : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-raised)]',
              )}
            >
              <span style={{ fontFamily: item.cssFamily }} className="text-base font-normal">
                {item.name}
              </span>
              <span className="text-[11px] opacity-80">{item.description}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-[var(--color-text)]">Corner style (20)</p>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {CORNER_STYLES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeCorner(item.id)}
              aria-pressed={corner === item.id}
              style={{ borderRadius: item.buttonRadius }}
              className={cn(
                'min-h-[44px] border px-2.5 text-xs font-semibold transition-colors focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                corner === item.id
                  ? 'border-[var(--color-text)] bg-[var(--color-text)] text-[var(--color-bg)]'
                  : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-raised)]',
              )}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
