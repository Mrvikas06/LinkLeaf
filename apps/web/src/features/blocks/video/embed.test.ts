import { describe, expect, it } from 'vitest';
import { parseVideoEmbedUrl } from './embed';

describe('parseVideoEmbedUrl', () => {
  it('parses YouTube watch, shorts, and youtu.be URLs into nocookie embeds', () => {
    expect(parseVideoEmbedUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toEqual({
      provider: 'youtube',
      embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    });
    expect(parseVideoEmbedUrl('https://youtu.be/dQw4w9WgXcQ')).toEqual({
      provider: 'youtube',
      embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    });
    expect(parseVideoEmbedUrl('https://youtube.com/shorts/abcDEF123')).toEqual({
      provider: 'youtube',
      embedUrl: 'https://www.youtube-nocookie.com/embed/abcDEF123',
    });
  });

  it('parses Vimeo URLs into player embeds', () => {
    expect(parseVideoEmbedUrl('https://vimeo.com/123456789')).toEqual({
      provider: 'vimeo',
      embedUrl: 'https://player.vimeo.com/video/123456789',
    });
  });

  it('rejects non-allowlisted domains and javascript URLs', () => {
    expect(parseVideoEmbedUrl('https://evil.example/video/123')).toBeNull();
    expect(parseVideoEmbedUrl('javascript:alert(1)')).toBeNull();
  });
});
