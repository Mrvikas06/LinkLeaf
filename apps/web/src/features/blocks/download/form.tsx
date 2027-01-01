'use client';

import * as React from 'react';
import { Button, Input } from '@/components/ui';
import type { DownloadBlockData } from './schema';

export interface DownloadBlockFormProps {
  data: DownloadBlockData;
  onChange: (next: DownloadBlockData) => void;
}

/**
 * Form controls for configuring an email-delivered free download block.
 */
export function DownloadBlockForm({ data, onChange }: DownloadBlockFormProps) {
  const fileRef = React.useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = React.useState(false);
  const [uploadError, setUploadError] = React.useState<string | null>(null);

  const titleError = data.title.trim().length === 0 ? 'Title is required' : undefined;

  async function handleFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/uploads/download', { method: 'POST', body: formData });
      const payload = (await res.json()) as {
        fileKey?: string;
        fileName?: string;
        error?: string;
      };
      if (!res.ok || !payload.fileKey) {
        setUploadError(payload.error ?? 'Could not upload file.');
        return;
      }
      onChange({
        ...data,
        fileKey: payload.fileKey,
        fileName: payload.fileName ?? file.name,
      });
    } catch {
      setUploadError('Network error while uploading file.');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  }

  return (
    <div className="space-y-3">
      <Input
        label="Download title"
        placeholder="2026 Typography Guide"
        value={data.title}
        error={titleError}
        onChange={(e) => onChange({ ...data, title: e.target.value })}
      />
      <Input
        label="Description (optional)"
        placeholder="Enter your email to receive an expiring link."
        value={data.description ?? ''}
        onChange={(e) => onChange({ ...data, description: e.target.value })}
      />
      <Input
        label="Button label"
        placeholder="Email me the file"
        value={data.buttonLabel ?? ''}
        onChange={(e) => onChange({ ...data, buttonLabel: e.target.value })}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-2.5">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium text-[var(--color-text)]">
            {data.fileKey ? data.fileName || data.fileKey : 'No file uploaded yet'}
          </p>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            PDF up to 5 MB or image up to 2 MB.
          </p>
        </div>

        <input
          ref={fileRef}
          type="file"
          accept="application/pdf,image/png,image/jpeg,image/webp,image/gif"
          className="hidden"
          aria-label="Upload downloadable file"
          onChange={handleFileUpload}
        />
        <Button
          type="button"
          variant="secondary"
          size="sm"
          loading={uploading}
          onClick={() => fileRef.current?.click()}
        >
          {data.fileKey ? 'Replace file' : 'Upload file'}
        </Button>
      </div>

      {uploadError && (
        <p role="alert" className="text-sm text-[var(--color-error)]">
          {uploadError}
        </p>
      )}
    </div>
  );
}
