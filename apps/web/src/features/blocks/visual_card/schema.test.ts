import { describe, expect, it } from 'vitest';
import { visualCardBlockSchema } from './schema';

describe('visualCardBlockSchema', () => {
  it('accepts valid visual card data with optional imageUrl', () => {
    const res = visualCardBlockSchema.safeParse({
      title: 'Studio Zine',
      url: 'https://example.com/zine',
      subtitle: 'Issue 04 now available',
      imageUrl: 'https://example.com/cover.jpg',
    });
    expect(res.success).toBe(true);
  });

  it('rejects javascript: URLs and invalid image schemes', () => {
    expect(
      visualCardBlockSchema.safeParse({
        title: 'Bad',
        url: 'javascript:alert(1)',
      }).success,
    ).toBe(false);

    expect(
      visualCardBlockSchema.safeParse({
        title: 'Bad image',
        url: 'https://example.com',
        imageUrl: 'ftp://example.com/img.png',
      }).success,
    ).toBe(false);
  });
});
