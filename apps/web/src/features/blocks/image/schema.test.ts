import { describe, expect, it } from 'vitest';
import { imageBlockSchema } from './schema';

describe('imageBlockSchema', () => {
  it('accepts uploaded media paths and https image URLs', () => {
    expect(
      imageBlockSchema.safeParse({
        imageUrl: '/api/uploads/media/photo.png',
        alt: 'Ceramic mug on table',
        caption: 'Fall collection',
        linkUrl: '',
      }).success,
    ).toBe(true);
  });

  it('requires alt text and rejects unsafe link protocols', () => {
    expect(
      imageBlockSchema.safeParse({
        imageUrl: 'https://example.com/photo.jpg',
        alt: '',
      }).success,
    ).toBe(false);

    expect(
      imageBlockSchema.safeParse({
        imageUrl: 'https://example.com/photo.jpg',
        alt: 'Photo',
        linkUrl: 'javascript:alert(1)',
      }).success,
    ).toBe(false);
  });
});
