import { describe, expect, it } from 'vitest';
import { offerBlockSchema } from './schema';

describe('offerBlockSchema', () => {
  it('accepts valid offer card details', () => {
    const res = offerBlockSchema.safeParse({
      title: 'Print Shop Discount',
      description: 'Save on all risograph posters this week.',
      badge: '20% OFF',
      code: 'PAPER20',
      ctaLabel: 'Shop prints',
      url: 'https://example.com/shop',
    });
    expect(res.success).toBe(true);
  });

  it('rejects empty title or unsafe URLs', () => {
    expect(
      offerBlockSchema.safeParse({
        title: '',
        url: 'https://example.com',
      }).success,
    ).toBe(false);

    expect(
      offerBlockSchema.safeParse({
        title: 'Deal',
        url: 'javascript:alert(1)',
      }).success,
    ).toBe(false);
  });
});
