export type MusicProvider = 'spotify' | 'soundcloud';

export interface ParsedMusicEmbed {
  provider: MusicProvider;
  embedUrl: string;
}

const SPOTIFY_KINDS = new Set(['track', 'album', 'playlist', 'episode', 'show']);
const SPOTIFY_ID_RE = /^[a-zA-Z0-9]{10,32}$/;

/**
 * Parses a Spotify or SoundCloud URL against an explicit host allowlist.
 */
export function parseMusicEmbedUrl(rawUrl: string): ParsedMusicEmbed | null {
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

  if (host === 'open.spotify.com') {
    const parts = parsed.pathname.split('/').filter(Boolean);
    const kind = parts[0] === 'embed' ? parts[1] : parts[0];
    const id = parts[0] === 'embed' ? parts[2] : parts[1];
    if (!kind || !id || !SPOTIFY_KINDS.has(kind) || !SPOTIFY_ID_RE.test(id)) {
      return null;
    }
    return {
      provider: 'spotify',
      embedUrl: `https://open.spotify.com/embed/${kind}/${id}`,
    };
  }

  if (host === 'soundcloud.com' || host === 'www.soundcloud.com') {
    const parts = parsed.pathname.split('/').filter(Boolean);
    if (parts.length < 1) return null;
    const cleanUrl = `https://soundcloud.com/${parts.join('/')}`;
    return {
      provider: 'soundcloud',
      embedUrl: `https://w.soundcloud.com/player/?url=${encodeURIComponent(cleanUrl)}&color=%232F6B4F&auto_play=false`,
    };
  }

  return null;
}
