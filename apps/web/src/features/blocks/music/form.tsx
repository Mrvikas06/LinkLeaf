'use client';

import { Input } from '@/components/ui';
import { parseMusicEmbedUrl } from './embed';
import type { MusicBlockData } from './schema';

export interface MusicBlockFormProps {
  data: MusicBlockData;
  onChange: (next: MusicBlockData) => void;
}

/**
 * Form controls for editing an allowlisted Spotify or SoundCloud player block.
 */
export function MusicBlockForm({ data, onChange }: MusicBlockFormProps) {
  const urlTrimmed = data.url.trim();
  const parsed = urlTrimmed.length > 0 ? parseMusicEmbedUrl(urlTrimmed) : null;
  const urlError =
    urlTrimmed.length > 0 && !parsed ? 'Paste a valid Spotify or SoundCloud link' : undefined;

  return (
    <div className="space-y-3">
      <Input
        label="Music URL"
        placeholder="https://open.spotify.com/track/..."
        value={data.url}
        error={urlError}
        hint="Supports Spotify tracks, albums, playlists, episodes, and SoundCloud."
        onChange={(e) => onChange({ ...data, url: e.target.value })}
      />
      <Input
        label="Label (optional)"
        placeholder="Currently listening"
        value={data.title ?? ''}
        onChange={(e) => onChange({ ...data, title: e.target.value })}
      />
    </div>
  );
}
