'use client';

import { Input } from '@/components/ui';
import { parseVideoEmbedUrl } from './embed';
import type { VideoBlockData } from './schema';

export interface VideoBlockFormProps {
  data: VideoBlockData;
  onChange: (next: VideoBlockData) => void;
}

/**
 * Form controls for editing an allowlisted YouTube or Vimeo embed block.
 */
export function VideoBlockForm({ data, onChange }: VideoBlockFormProps) {
  const urlTrimmed = data.url.trim();
  const parsed = urlTrimmed.length > 0 ? parseVideoEmbedUrl(urlTrimmed) : null;
  const urlError =
    urlTrimmed.length > 0 && !parsed ? 'Paste a valid YouTube or Vimeo link' : undefined;

  return (
    <div className="space-y-3">
      <Input
        label="Video URL"
        placeholder="https://www.youtube.com/watch?v=..."
        value={data.url}
        error={urlError}
        hint="Supports YouTube and Vimeo links."
        onChange={(e) => onChange({ ...data, url: e.target.value })}
      />
      <Input
        label="Caption (optional)"
        placeholder="Behind the scenes"
        value={data.title ?? ''}
        onChange={(e) => onChange({ ...data, title: e.target.value })}
      />
    </div>
  );
}
