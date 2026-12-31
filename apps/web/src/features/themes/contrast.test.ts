import { describe, expect, it } from 'vitest';
import { getContrastRatio, meetsWcagAA } from '@/lib/design/contrast';
import { THEME_LIST } from './themes';

describe('Linkleaf 30-theme collection WCAG AA contrast', () => {
  it('contains exactly 30 unique themes', () => {
    expect(THEME_LIST).toHaveLength(30);
    const ids = new Set(THEME_LIST.map((t) => t.id));
    expect(ids.size).toBe(30);
  });

  it.each(THEME_LIST)('$id ($name) passes WCAG AA contrast across all token pairs', (theme) => {
    const { bg, surface, text, textMuted, accent, onAccent } = theme.colors;

    expect(
      meetsWcagAA(text, bg),
      `${theme.id}: text on bg (${getContrastRatio(text, bg).toFixed(2)})`,
    ).toBe(true);
    expect(
      meetsWcagAA(text, surface),
      `${theme.id}: text on surface (${getContrastRatio(text, surface).toFixed(2)})`,
    ).toBe(true);
    expect(
      meetsWcagAA(textMuted, bg),
      `${theme.id}: textMuted on bg (${getContrastRatio(textMuted, bg).toFixed(2)})`,
    ).toBe(true);
    expect(
      meetsWcagAA(textMuted, surface),
      `${theme.id}: textMuted on surface (${getContrastRatio(textMuted, surface).toFixed(2)})`,
    ).toBe(true);
    expect(
      meetsWcagAA(onAccent, accent),
      `${theme.id}: onAccent on accent (${getContrastRatio(onAccent, accent).toFixed(2)})`,
    ).toBe(true);
    expect(
      meetsWcagAA(accent, bg),
      `${theme.id}: accent on bg (${getContrastRatio(accent, bg).toFixed(2)})`,
    ).toBe(true);
    expect(
      meetsWcagAA(accent, surface),
      `${theme.id}: accent on surface (${getContrastRatio(accent, surface).toFixed(2)})`,
    ).toBe(true);
  });
});
