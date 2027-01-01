'use client';

import * as React from 'react';
import { Button, Input } from '@/components/ui';
import type { PdfResumeBlockData } from './schema';

export interface PdfResumeBlockFormProps {
  data: PdfResumeBlockData;
  onChange: (next: PdfResumeBlockData) => void;
}

/**
 * Form controls for editing a PDF resume block with <= 5 MB PDF upload.
 */
export function PdfResumeBlockForm({ data, onChange }: PdfResumeBlockFormProps) {
  const fileRef = React.useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = React.useState(false);
  const [uploadError, setUploadError] = React.useState<string | null>(null);

  const titleError = data.title.trim().length === 0 ? 'Title is required' : undefined;

  async function handlePdfUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/uploads/pdf', { method: 'POST', body: formData });
      const payload = (await res.json()) as { fileUrl?: string; error?: string };
      if (!res.ok || !payload.fileUrl) {
        setUploadError(payload.error ?? 'Could not upload PDF.');
        return;
      }
      onChange({ ...data, fileUrl: payload.fileUrl });
    } catch {
      setUploadError('Network error while uploading PDF.');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  }

  return (
    <div className="space-y-3">
      <Input
        label="Resume title"
        placeholder="Curriculum Vitae"
        value={data.title}
        error={titleError}
        onChange={(e) => onChange({ ...data, title: e.target.value })}
      />
      <Input
        label="Subtitle (optional)"
        placeholder="Updated 2026 — PDF"
        value={data.subtitle ?? ''}
        onChange={(e) => onChange({ ...data, subtitle: e.target.value })}
      />

      <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <Input
            label="PDF URL"
            placeholder="/api/resume/..."
            value={data.fileUrl}
            hint="Upload a PDF up to 5 MB or paste an HTTPS PDF link."
            onChange={(e) => onChange({ ...data, fileUrl: e.target.value })}
          />
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          aria-label="Upload PDF resume"
          onChange={handlePdfUpload}
        />
        <Button
          type="button"
          variant="secondary"
          size="sm"
          loading={uploading}
          onClick={() => fileRef.current?.click()}
        >
          Upload PDF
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
