import type * as React from 'react';
import { getCornerById } from './corners';
import { getFontById } from './fonts';
import { getThemeById } from './themes';
import type { PageAppearanceConfig } from './types';

/**
 * Turns a page's theme, font, and corner configuration into inline CSS custom properties.
 */
export function buildThemeCssVars(
  config: Pick<PageAppearanceConfig, 'theme' | 'font' | 'corner'>,
): React.CSSProperties {
  const theme = getThemeById(config.theme);
  const font = getFontById(config.font);
  const corner = getCornerById(config.corner);

  return {
    '--color-bg': theme.colors.bg,
    '--color-surface': theme.colors.surface,
    '--color-surface-raised': theme.colors.surfaceRaised,
    '--color-text': theme.colors.text,
    '--color-text-muted': theme.colors.textMuted,
    '--color-border': theme.colors.border,
    '--color-accent': theme.colors.accent,
    '--color-on-accent': theme.colors.onAccent,
    '--radius-button': corner.buttonRadius,
    '--radius-card': corner.cardRadius,
    '--radius-input': corner.inputRadius,
    '--font-page-title': font.cssFamily,
  } as React.CSSProperties;
}
