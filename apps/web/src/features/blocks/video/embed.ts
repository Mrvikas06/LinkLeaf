export type VideoProvider = 'youtube' | 'vimeo';

export interface ParsedVideoEmbed {
  provider: VideoProvider;
  embedUrl: string;
}

const YOUTUBE_ID_RE = /^[a-zA-Z0-9_-]{6,20}$/;
const VIMEO_ID_RE = /^[0-9]{4,15}$/;

/**
 * Parses a YouTube or Vimeo URL against an explicit host allowlist and returns a safe iframe src.
 */
export function parseVideoEmbedUrl(rawUrl: string): ParsedVideoEmbed | null {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  const host = parsed.hostname.toLowerCase();

  if (host === 'youtu.be') {
    const id = parsed.pathname.split('/').filter(Boolean)[0] ?? '';
    if (!YOUTUBE_ID_RE.test(id)) return null;
    return {
      provider: 'youtube',
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    };
  }

  if (host === 'youtube.com' || host === 'www.youtube.com' || host === 'm.youtube.com') {
    const parts = parsed.pathname.split('/').filter(Boolean);
    let id = '';

    if (parts[0] === 'watch') {
      id = parsed.searchParams.get('v') ?? '';
    } else if (parts[0] === 'shorts' || parts[0] === 'embed') {
      id = parts[1] ?? '';
    }

    if (!YOUTUBE_ID_RE.test(id)) return null;
    return {
      provider: 'youtube',
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    };
  }

  if (host === 'vimeo.com' || host === 'www.vimeo.com' || host === 'player.vimeo.com') {
    const parts = parsed.pathname.split('/').filter(Boolean);
    const candidate = parts[0] === 'video' ? (parts[1] ?? '') : (parts[0] ?? '');
    if (!VIMEO_ID_RE.test(candidate)) return null;
    return {
      provider: 'vimeo',
      embedUrl: `https://player.vimeo.com/video/${candidate}`,
    };
  }

  return null;
}
