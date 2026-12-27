'use client';

import { Input } from '@/components/ui';
import { safeLinkSchema } from '@/lib/validation';
import type { LinkBlockData } from './schema';

export interface LinkBlockFormProps {
  data: LinkBlockData;
  onChange: (next: LinkBlockData) => void;
}

/**
 * Form controls for editing a standard link block.
 */
export function LinkBlockForm({ data, onChange }: LinkBlockFormProps) {
  const titleError = data.title.trim().length === 0 ? 'Link title is required' : undefined;
  const urlParsed = safeLinkSchema.safeParse(data.url);
  const urlError =
    data.url.trim().length === 0 || urlParsed.success
      ? undefined
      : (urlParsed.error.issues[0]?.message ?? 'Invalid URL');

  return (
    <div className="space-y-3">
      <Input
        label="Link title"
        placeholder="Read my newsletter"
        value={data.title}
        error={titleError}
        onChange={(e) => onChange({ ...data, title: e.target.value })}
      />
      <Input
        label="URL"
        placeholder="https://example.com"
        value={data.url}
        error={urlError}
        onChange={(e) => onChange({ ...data, url: e.target.value })}
      />
      <Input
        label="Subtitle (optional)"
        placeholder="Short description"
        value={data.subtitle ?? ''}
        onChange={(e) => onChange({ ...data, subtitle: e.target.value })}
      />
    </div>
  );
}
