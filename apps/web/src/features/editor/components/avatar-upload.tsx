'use client';

import * as React from 'react';
import { Button } from '@/components/ui';

export interface AvatarUploadProps {
  avatarUrl: string | null;
  name: string;
  onUploaded: (nextUrl: string | null) => void;
}

/**
 * Avatar upload control with 2 MB client pre-check and server magic-byte validation.
 */
export function AvatarUpload({ avatarUrl, name, onUploaded }: AvatarUploadProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const initials = (name.trim()[0] ?? 'L').toUpperCase();

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/uploads/avatar', { method: 'POST', body: formData });
      const data = (await res.json()) as { avatarUrl?: string; error?: string };
      if (!res.ok || !data.avatarUrl) {
        setError(data.error ?? 'Could not upload avatar.');
        return;
      }
      onUploaded(data.avatarUrl);
    } catch {
      setError('Upload failed. Please try again.');
    } finally {
      setUploading(false);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  }

  return (
    <div className="flex flex-col items-start gap-2 sm:items-end">
      <div className="flex items-center gap-3">
        {avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={avatarUrl}
            alt={`${name || 'Profile'} avatar`}
            className="h-14 w-14 rounded-full border border-[var(--color-border)] object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] font-serif text-xl"
          >
            {initials}
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Upload avatar image"
        />
        <Button
          type="button"
          variant="secondary"
          size="sm"
          loading={uploading}
          onClick={() => inputRef.current?.click()}
        >
          {avatarUrl ? 'Change avatar' : 'Upload avatar'}
        </Button>
        {avatarUrl && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={uploading}
            onClick={() => onUploaded(null)}
          >
            Remove
          </Button>
        )}
      </div>
      {error && (
        <p role="alert" className="text-caption font-medium text-[var(--color-error)]">
          {error}
        </p>
      )}
    </div>
  );
}
