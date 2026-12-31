'use client';

import * as React from 'react';
import { THEME_LIST } from '@/features/themes';
import { cn } from '@/lib/utils/cn';

export interface ThemePickerProps {
  selectedThemeId: string;
  onSelect: (themeId: string) => void;
}

type ThemeFilter = 'all' | 'editorial' | 'botanical' | 'night';

/**
 * Interactive 30-theme swatch grid with category filters.
 */
export function ThemePicker({ selectedThemeId, onSelect }: ThemePickerProps) {
  const [filter, setFilter] = React.useState<ThemeFilter>('all');

  const visibleThemes =
    filter === 'all' ? THEME_LIST : THEME_LIST.filter((theme) => theme.category === filter);

  const filters: Array<{ id: ThemeFilter; label: string }> = [
    { id: 'all', label: 'All (30)' },
    { id: 'editorial', label: 'Editorial' },
    { id: 'botanical', label: 'Botanical' },
    { id: 'night', label: 'Night' },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter themes">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            aria-pressed={filter === item.id}
            className={cn(
              'min-h-[44px] rounded-full border px-3.5 text-xs font-semibold transition-colors focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
              filter === item.id
                ? 'border-[var(--color-text)] bg-[var(--color-text)] text-[var(--color-bg)]'
                : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-raised)]',
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {visibleThemes.map((theme) => {
          const isSelected = theme.id === selectedThemeId;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => onSelect(theme.id)}
              aria-pressed={isSelected}
              className={cn(
                'flex min-h-[76px] flex-col justify-between rounded-[12px] border p-2.5 text-left transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                isSelected
                  ? 'ring-2 ring-[var(--color-accent)] ring-offset-2 ring-offset-[var(--color-surface)]'
                  : '',
              )}
              style={{
                backgroundColor: theme.colors.bg,
                borderColor: theme.colors.border,
                color: theme.colors.text,
              }}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span
                  className="h-4 w-4 rounded-full border"
                  style={{
                    backgroundColor: theme.colors.accent,
                    borderColor: theme.colors.border,
                  }}
                />
                <span
                  className="h-3 w-8 rounded-full border"
                  style={{
                    backgroundColor: theme.colors.surface,
                    borderColor: theme.colors.border,
                  }}
                />
              </div>
              <span className="mt-2 truncate text-xs font-semibold">{theme.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
