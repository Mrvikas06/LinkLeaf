import { describe, expect, it } from 'vitest';
import { trackEventSchema } from './schema';

describe('trackEventSchema', () => {
  it('accepts valid page_view and block_click payloads', () => {
    expect(
      trackEventSchema.safeParse({
        pageId: '11111111-1111-4111-8111-111111111111',
        type: 'page_view',
        referrer: 'https://github.com/test',
      }).success,
    ).toBe(true);

    expect(
      trackEventSchema.safeParse({
        pageId: '11111111-1111-4111-8111-111111111111',
        blockId: '22222222-2222-4222-8222-222222222222',
        type: 'block_click',
      }).success,
    ).toBe(true);
  });

  it('rejects unknown event types or malformed IDs', () => {
    expect(
      trackEventSchema.safeParse({
        pageId: 'not-a-uuid',
        type: 'page_view',
      }).success,
    ).toBe(false);
  });
});
