import { parseMusicEmbedUrl } from './embed';
import type { MusicBlockData } from './schema';

export interface MusicBlockViewProps {
  data: MusicBlockData;
}

/**
 * Shared music embed block rendering a compact Spotify or SoundCloud iframe player.
 */
export function MusicBlockView({ data }: MusicBlockViewProps) {
  const parsed = parseMusicEmbedUrl(data.url);

  if (!parsed) {
    return (
      <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-left text-sm text-[var(--color-text-muted)]">
        Unsupported music URL.
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)]">
      {data.title?.trim() ? (
        <p className="border-b border-[var(--color-border)] px-4 py-2 text-left text-sm font-medium break-words text-[var(--color-text)]">
          {data.title}
        </p>
      ) : null}
      <iframe
        src={parsed.embedUrl}
        title={data.title?.trim() || `${parsed.provider} player`}
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        className="h-[152px] w-full border-0"
      />
    </div>
  );
}
