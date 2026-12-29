'use client';

import * as React from 'react';
import { Button, Card, Input, Textarea } from '@/components/ui';
import type { SeoSettings } from '@/features/public/types';

export interface SeoFormProps {
  seo: SeoSettings;
  faviconUrl: string | null;
  onChangeSeo: (seo: SeoSettings) => void;
  onChangeFavicon: (faviconUrl: string | null) => void;
}

/**
 * Editor form for customizing public page SEO metadata, indexing, and custom favicon.
 */
export function SeoForm({ seo, faviconUrl, onChangeSeo, onChangeFavicon }: SeoFormProps) {
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = React.useState(false);
  const [uploadError, setUploadError] = React.useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = React.useState(false);

  async function handleFaviconChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setUploadSuccess(false);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/uploads/favicon', {
        method: 'POST',
        body: formData,
      });
      const data = (await res.json()) as { faviconUrl?: string; error?: string };

      if (!res.ok || !data.faviconUrl) {
        setUploadError(data.error ?? 'Could not upload favicon.');
        return;
      }

      onChangeFavicon(data.faviconUrl);
      setUploadSuccess(true);
    } catch {
      setUploadError('Network error while uploading favicon.');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  }

  return (
    <Card className="space-y-4">
      <div>
        <h2 className="font-serif text-xl font-normal text-[var(--color-text)]">
          SEO &amp; Browser Icon
        </h2>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          Customize how your public page appears in search results and browser tabs.
        </p>
      </div>

      <Input
        id="seo-title"
        label="SEO title"
        value={seo.title ?? ''}
        maxLength={70}
        placeholder="Maya Lin — Illustrator & Writer"
        hint="Optional. Defaults to your display name (max 70 characters)."
        onChange={(e) => onChangeSeo({ ...seo, title: e.target.value })}
      />

      <Textarea
        id="seo-description"
        label="SEO description"
        value={seo.description ?? ''}
        maxLength={160}
        rows={3}
        placeholder="Links to my portfolio, zines, and studio newsletter."
        hint="Optional. Defaults to your bio (max 160 characters)."
        onChange={(e) => onChangeSeo({ ...seo, description: e.target.value })}
      />

      <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-sm text-[var(--color-text)]">
        <input
          type="checkbox"
          checked={Boolean(seo.noIndex)}
          onChange={(e) => onChangeSeo({ ...seo, noIndex: e.target.checked })}
          className="h-5 w-5 rounded border border-[var(--color-border)] accent-[var(--color-accent)] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        />
        <span>Hide page from search engines (noindex)</span>
      </label>

      <div className="border-t border-[var(--color-border)] pt-4">
        <p className="text-sm font-medium text-[var(--color-text)]">Custom favicon</p>
        <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">
          PNG, JPEG, or WebP up to 2 MB.
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          {faviconUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={faviconUrl}
              alt="Custom favicon preview"
              className="h-10 w-10 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-raised)] object-cover"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-dashed border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">
              Icon
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            aria-label="Upload custom favicon"
            onChange={handleFaviconChange}
          />

          <Button
            type="button"
            variant="secondary"
            size="sm"
            loading={uploading}
            onClick={() => fileInputRef.current?.click()}
          >
            {faviconUrl ? 'Replace favicon' : 'Upload favicon'}
          </Button>

          {faviconUrl && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                setUploadSuccess(false);
                setUploadError(null);
                onChangeFavicon(null);
              }}
            >
              Remove
            </Button>
          )}
        </div>

        {uploadError && (
          <p role="alert" className="mt-2 text-sm text-[var(--color-error)]">
            {uploadError}
          </p>
        )}
        {uploadSuccess && (
          <p role="status" className="mt-2 text-sm text-[var(--color-success)]">
            Favicon updated.
          </p>
        )}
      </div>
    </Card>
  );
}
