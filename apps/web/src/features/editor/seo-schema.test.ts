import { describe, expect, it } from 'vitest';
import { normalizeSeoSettings, seoSchema } from './seo-schema';

describe('seoSchema', () => {
  it('accepts valid SEO title, description, and noIndex', () => {
    const res = seoSchema.safeParse({
      title: '  Maya Lin — Illustrator  ',
      description: 'Zines, prints, and studio notes.',
      noIndex: true,
    });
    expect(res.success).toBe(true);
    if (res.success) {
      expect(normalizeSeoSettings(res.data)).toEqual({
        title: 'Maya Lin — Illustrator',
        description: 'Zines, prints, and studio notes.',
        noIndex: true,
      });
    }
  });

  it('rejects overly long SEO title or description', () => {
    expect(seoSchema.safeParse({ title: 'a'.repeat(71) }).success).toBe(false);
    expect(seoSchema.safeParse({ description: 'a'.repeat(161) }).success).toBe(false);
  });

  it('strips empty fields in normalizeSeoSettings', () => {
    expect(normalizeSeoSettings({ title: '   ', description: '', noIndex: false })).toEqual({});
  });
});
