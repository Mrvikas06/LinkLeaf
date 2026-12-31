'use client';

import { Button, Card } from '@/components/ui';
import type { PageAppearanceConfig } from '@/features/themes';
import { ThemePicker } from './theme-picker';
import { TypographyCornerPicker } from './typography-corner-picker';

export interface AppearancePanelProps {
  appearance: PageAppearanceConfig;
  savedAppearance: PageAppearanceConfig;
  onChange: (next: PageAppearanceConfig) => void;
}

/**
 * Editor panel for previewing and customizing theme, font, corner style, and layout.
 */
export function AppearancePanel({ appearance, savedAppearance, onChange }: AppearancePanelProps) {
  const hasChanges =
    appearance.theme !== savedAppearance.theme ||
    appearance.font !== savedAppearance.font ||
    appearance.corner !== savedAppearance.corner ||
    appearance.layout !== savedAppearance.layout;

  return (
    <Card className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-normal text-[var(--color-text)]">Appearance</h2>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            Preview 30 themes, 3 title fonts, 20 corner styles, and page layouts live.
          </p>
        </div>

        {hasChanges && (
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => onChange(savedAppearance)}
          >
            Reset
          </Button>
        )}
      </div>

      <ThemePicker
        selectedThemeId={appearance.theme}
        onSelect={(theme) => onChange({ ...appearance, theme })}
      />

      <div className="border-t border-[var(--color-border)] pt-5">
        <TypographyCornerPicker
          font={appearance.font}
          corner={appearance.corner}
          layout={appearance.layout}
          onChangeFont={(font) => onChange({ ...appearance, font })}
          onChangeCorner={(corner) => onChange({ ...appearance, corner })}
          onChangeLayout={(layout) => onChange({ ...appearance, layout })}
        />
      </div>
    </Card>
  );
}
