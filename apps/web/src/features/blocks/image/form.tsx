'use client';

import * as React from 'react';
import { Button, Input } from '@/components/ui';
import type { ImageBlockData } from './schema';

export interface ImageBlockFormProps {
  data: ImageBlockData;
  onChange: (next: ImageBlockData) => void;
}

/**
 * Form controls for editing an image block with direct file upload or image URL.
 */
export function ImageBlockForm({ data, onChange }: ImageBlockFormProps) {
  const fileRef = React.useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = React.useState(false);
  const [uploadError, setUploadError] = React.useState<string | null>(null);

  const altError = data.alt.trim().length === 0 ? 'Alt text is required' : undefined;

  async function handleFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/uploads/media', { method: 'POST', body: formData });
      const payload = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !payload.url) {
        setUploadError(payload.error ?? 'Could not upload image.');
        return;
      }
      onChange({ ...data, imageUrl: payload.url });
    } catch {
      setUploadError('Network error while uploading image.');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <Input
            label="Image URL"
            placeholder="https://example.com/photo.jpg"
            value={data.imageUrl}
            onChange={(e) => onChange({ ...data, imageUrl: e.target.value })}
          />
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="hidden"
          aria-label="Upload block image"
          onChange={handleFileUpload}
        />
        <Button
          type="button"
          variant="secondary"
          size="sm"
          loading={uploading}
          onClick={() => fileRef.current?.click()}
        >
          Upload image
        </Button>
      </div>

      {uploadError && (
        <p role="alert" className="text-sm text-[var(--color-error)]">
          {uploadError}
        </p>
      )}

      <Input
        label="Alt text"
        placeholder="Describe the image for screen readers"
        value={data.alt}
        error={altError}
        onChange={(e) => onChange({ ...data, alt: e.target.value })}
      />
      <Input
        label="Caption (optional)"
        placeholder="Printed on cotton paper"
        value={data.caption ?? ''}
        onChange={(e) => onChange({ ...data, caption: e.target.value })}
      />
      <Input
        label="Click link (optional)"
        placeholder="https://example.com/shop"
        value={data.linkUrl ?? ''}
        onChange={(e) => onChange({ ...data, linkUrl: e.target.value })}
      />
    </div>
  );
}
