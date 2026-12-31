import { describe, expect, it } from 'vitest';
import { TITLE_FONTS, getFontById } from './fonts';

describe('TITLE_FONTS', () => {
  it('provides 3 title font choices and falls back to Newsreader', () => {
    expect(TITLE_FONTS).toHaveLength(3);
    expect(getFontById('instrument-sans').cssFamily).toContain('--font-instrument-sans');
    expect(getFontById('unknown').id).toBe('newsreader');
  });
});
