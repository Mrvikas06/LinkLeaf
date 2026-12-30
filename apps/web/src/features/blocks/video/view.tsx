import { parseVideoEmbedUrl } from './embed';
import type { VideoBlockData } from './schema';

export interface VideoBlockViewProps {
  data: VideoBlockData;
}

/**
 * Shared video embed block rendering a responsive 16:9 iframe for allowlisted hosts.
 */
export function VideoBlockView({ data }: VideoBlockViewProps) {
  const parsed = parseVideoEmbedUrl(data.url);

  if (!parsed) {
    return (
      <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-left text-sm text-[var(--color-text-muted)]">
        Unsupported video URL.
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)]">
      <div className="aspect-video w-full bg-[var(--color-surface-raised)]">
        <iframe
          src={parsed.embedUrl}
          title={data.title?.trim() || `${parsed.provider} video`}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>
      {data.title?.trim() ? (
        <p className="px-4 py-2.5 text-left text-sm font-medium break-words text-[var(--color-text)]">
          {data.title}
        </p>
      ) : null}
    </div>
  );
}
