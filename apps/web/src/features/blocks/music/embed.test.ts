import { describe, expect, it } from 'vitest';
import { parseMusicEmbedUrl } from './embed';

describe('parseMusicEmbedUrl', () => {
  it('parses Spotify track and playlist URLs', () => {
    expect(
      parseMusicEmbedUrl('https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC?si=123'),
    ).toEqual({
      provider: 'spotify',
      embedUrl: 'https://open.spotify.com/embed/track/4uLU6hMCjMI75M1A2tKUQC',
    });
  });

  it('parses SoundCloud track URLs', () => {
    const res = parseMusicEmbedUrl('https://soundcloud.com/forss/flickermood');
    expect(res?.provider).toBe('soundcloud');
    expect(res?.embedUrl).toContain('https://w.soundcloud.com/player/?url=');
  });

  it('rejects non-allowlisted domains', () => {
    expect(parseMusicEmbedUrl('https://evil.example/track/123')).toBeNull();
  });
});
