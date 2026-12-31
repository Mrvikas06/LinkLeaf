import { describe, expect, it } from 'vitest';
import { buildThemeCssVars } from './vars';

describe('buildThemeCssVars', () => {
  it('maps theme colors, font family, and corner radii to CSS variables', () => {
    const vars = buildThemeCssVars({
      theme: 'nocturne-sage',
      font: 'geist-mono',
      corner: 'pill',
    }) as Record<string, string>;

    expect(vars['--color-bg']).toBe('#130D0C');
    expect(vars['--color-accent']).toBe('#6FBF98');
    expect(vars['--radius-button']).toBe('9999px');
    expect(vars['--font-page-title']).toContain('--font-geist-mono');
  });

  it('falls back to default tokens for unknown IDs', () => {
    const vars = buildThemeCssVars({
      theme: 'nonexistent',
      font: 'nonexistent',
      corner: 'nonexistent',
    }) as Record<string, string>;

    expect(vars['--color-bg']).toBe('#F7F1E3');
    expect(vars['--font-page-title']).toContain('--font-newsreader');
    expect(vars['--radius-button']).toBe('12px');
  });
});
