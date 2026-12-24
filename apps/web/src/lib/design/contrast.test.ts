import { describe, expect, it } from 'vitest';
import { getContrastRatio, meetsWcagAA } from './contrast';
import { DARK_PALETTE, LIGHT_PALETTE } from './tokens';

describe('Section 5 palette WCAG AA contrast', () => {
  it.each([
    ['light', LIGHT_PALETTE],
    ['dark', DARK_PALETTE],
  ])('meets WCAG AA for %s mode semantic pairs', (_mode, palette) => {
    expect(meetsWcagAA(palette.text, palette.bg)).toBe(true);
    expect(meetsWcagAA(palette.text, palette.surface)).toBe(true);
    expect(meetsWcagAA(palette.text, palette.surfaceRaised)).toBe(true);
    expect(meetsWcagAA(palette.textMuted, palette.bg)).toBe(true);
    expect(meetsWcagAA(palette.textMuted, palette.surface)).toBe(true);
    expect(meetsWcagAA(palette.accent, palette.bg)).toBe(true);
    expect(meetsWcagAA(palette.accent, palette.surface)).toBe(true);
    expect(meetsWcagAA(palette.onAccent, palette.accent)).toBe(true);
    expect(meetsWcagAA(palette.error, palette.bg)).toBe(true);
    expect(meetsWcagAA(palette.error, palette.surface)).toBe(true);
    expect(meetsWcagAA(palette.success, palette.bg)).toBe(true);
    expect(meetsWcagAA(palette.success, palette.surface)).toBe(true);
  });

  it('computes expected contrast for pure black and white', () => {
    expect(getContrastRatio('#FFFFFF', '#000000')).toBeCloseTo(21, 1);
  });
});
