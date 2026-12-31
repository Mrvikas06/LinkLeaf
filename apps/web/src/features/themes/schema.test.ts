import { describe, expect, it } from 'vitest';
import { appearanceSchema } from './schema';

describe('appearanceSchema', () => {
  it('accepts valid theme, font, corner, and layout values', () => {
    const res = appearanceSchema.safeParse({
      theme: 'coastal-mist',
      font: 'instrument-sans',
      corner: 'ticket',
      layout: 'card',
    });
    expect(res.success).toBe(true);
  });

  it('rejects unknown theme or layout', () => {
    expect(
      appearanceSchema.safeParse({
        theme: 'invalid-theme',
        font: 'newsreader',
        corner: 'soft',
        layout: 'plain',
      }).success,
    ).toBe(false);
  });
});
