import { describe, expect, it } from 'vitest';
import { CORNER_STYLES, getCornerById } from './corners';

describe('CORNER_STYLES', () => {
  it('contains 20 unique corner styles', () => {
    expect(CORNER_STYLES).toHaveLength(20);
    expect(new Set(CORNER_STYLES.map((c) => c.id)).size).toBe(20);
  });

  it('resolves known corner styles and falls back to Editorial', () => {
    expect(getCornerById('sharp').buttonRadius).toBe('0px');
    expect(getCornerById('pill').buttonRadius).toBe('9999px');
    expect(getCornerById('unknown').id).toBe('rounded-lg');
  });
});
