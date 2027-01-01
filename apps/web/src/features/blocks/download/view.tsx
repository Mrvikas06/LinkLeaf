'use client';

import * as React from 'react';
import type { DownloadBlockData } from './schema';

export interface DownloadBlockViewProps {
  blockId: string;
  data: DownloadBlockData;
}

/**
 * Shared email-delivered download block requesting visitor email and sending an expiring link.
 */
export function DownloadBlockView({ blockId, data }: DownloadBlockViewProps) {
  const [email, setEmail] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [sent, setSent] = React.useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSent(false);
    setSubmitting(true);

    try {
      const res = await fetch('/api/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ blockId, email }),
      });
      const payload = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(payload.error ?? 'Could not send download link.');
        return;
      }
      setSent(true);
      setEmail('');
    } catch {
      setError('Network error while requesting download.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="w-full rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-left text-[var(--color-text)] shadow-[var(--shadow-card)]">
      <p className="font-serif text-lg leading-snug font-normal break-words">
        {data.title || 'Free download'}
      </p>
      {data.description?.trim() ? (
        <p className="text-small mt-1 break-words text-[var(--color-text-muted)]">
          {data.description}
        </p>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input
          type="email"
          required
          aria-label="Email address for download"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-h-[44px] min-w-0 flex-1 rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        />
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[var(--radius-button)] bg-[var(--color-text)] px-4 text-sm font-semibold text-[var(--color-bg)] transition-transform duration-200 ease-out hover:-rotate-[1.5deg] disabled:opacity-60 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        >
          {submitting ? 'Sending...' : data.buttonLabel?.trim() || 'Email me the file'}
        </button>
      </form>

      {error && (
        <p role="alert" className="mt-2 text-sm text-[var(--color-error)]">
          {error}
        </p>
      )}
      {sent && (
        <p role="status" className="mt-2 text-sm text-[var(--color-success)]">
          Check your inbox for your expiring download link.
        </p>
      )}
    </div>
  );
}
