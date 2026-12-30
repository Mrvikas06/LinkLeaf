'use client';

import * as React from 'react';
import { Button, Input } from '@/components/ui';
import { safeHttpUrlSchema, safeLinkSchema } from '@/lib/validation';
import type { VisualCardBlockData } from './schema';

export interface VisualCardBlockFormProps {
  data: VisualCardBlockData;
  onChange: (next: VisualCardBlockData) => void;
}

/**
 * Form controls for editing a visual card block with optional URL unfurling.
 */
export function VisualCardBlockForm({ data, onChange }: VisualCardBlockFormProps) {
  const [fetching, setFetching] = React.useState(false);
  const [fetchError, setFetchError] = React.useState<string | null>(null);

  const titleError = data.title.trim().length === 0 ? 'Card title is required' : undefined;
  const urlParsed = safeLinkSchema.safeParse(data.url);
  const urlError =
    data.url.trim().length === 0 || urlParsed.success
      ? undefined
      : (urlParsed.error.issues[0]?.message ?? 'Invalid URL');

  const canUnfurl = safeHttpUrlSchema.safeParse(data.url).success;

  async function handleUnfurl() {
    if (!canUnfurl) return;
    setFetchError(null);
    setFetching(true);

    try {
      const res = await fetch('/api/unfurl', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: data.url }),
      });
      const payload = (await res.json()) as {
        title?: string;
        description?: string;
        imageUrl?: string | null;
        error?: string;
      };

      if (!res.ok) {
        setFetchError(payload.error ?? 'Could not fetch link details.');
        return;
      }

      onChange({
        ...data,
        title: payload.title || data.title,
        subtitle: payload.description || data.subtitle,
        imageUrl: payload.imageUrl ?? data.imageUrl,
      });
    } catch {
      setFetchError('Network error while fetching link details.');
    } finally {
      setFetching(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <Input
            label="Destination URL"
            placeholder="https://example.com/article"
            value={data.url}
            error={urlError}
            onChange={(e) => onChange({ ...data, url: e.target.value })}
          />
        </div>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          loading={fetching}
          disabled={!canUnfurl}
          onClick={handleUnfurl}
        >
          Fetch details
        </Button>
      </div>

      {fetchError && (
        <p role="alert" className="text-sm text-[var(--color-error)]">
          {fetchError}
        </p>
      )}

      <Input
        label="Card title"
        placeholder="Featured essay"
        value={data.title}
        error={titleError}
        onChange={(e) => onChange({ ...data, title: e.target.value })}
      />
      <Input
        label="Subtitle (optional)"
        placeholder="Short description"
        value={data.subtitle ?? ''}
        onChange={(e) => onChange({ ...data, subtitle: e.target.value })}
      />
      <Input
        label="Thumbnail image URL (optional)"
        placeholder="https://example.com/cover.jpg"
        value={data.imageUrl ?? ''}
        onChange={(e) => onChange({ ...data, imageUrl: e.target.value })}
      />
    </div>
  );
}
