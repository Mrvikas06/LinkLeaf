'use client';

import * as React from 'react';
import type { ContactBlockData } from './schema';

export interface ContactBlockViewProps {
  pageId: string;
  data: ContactBlockData;
}

/**
 * Shared public contact form block submitting messages to /api/contact.
 */
export function ContactBlockView({ pageId, data }: ContactBlockViewProps) {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [body, setBody] = React.useState('');
  const [website, setWebsite] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [sent, setSent] = React.useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSent(false);
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pageId, name, email, body, website }),
      });
      const payload = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(payload.error ?? 'Could not send message.');
        return;
      }
      setSent(true);
      setName('');
      setEmail('');
      setBody('');
    } catch {
      setError('Network error while sending message.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="w-full rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-left text-[var(--color-text)] shadow-[var(--shadow-card)]">
      <p className="font-serif text-lg leading-snug font-normal break-words">
        {data.heading || 'Send a message'}
      </p>
      {data.description?.trim() ? (
        <p className="text-small mt-1 break-words text-[var(--color-text-muted)]">
          {data.description}
        </p>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
        />

        <input
          type="text"
          required
          aria-label="Your name"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="min-h-[44px] w-full rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        />
        <input
          type="email"
          required
          aria-label="Your email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-h-[44px] w-full rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        />
        <textarea
          required
          rows={3}
          aria-label="Message"
          placeholder="Write your message..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="w-full rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-bg)] p-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        />

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--radius-button)] bg-[var(--color-text)] px-4 text-sm font-semibold text-[var(--color-bg)] transition-transform duration-200 ease-out hover:-rotate-[1.5deg] disabled:opacity-60 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        >
          {submitting ? 'Sending...' : data.submitLabel?.trim() || 'Send message'}
        </button>
      </form>

      {error && (
        <p role="alert" className="mt-2 text-sm text-[var(--color-error)]">
          {error}
        </p>
      )}
      {sent && (
        <p role="status" className="mt-2 text-sm text-[var(--color-success)]">
          {data.successMessage?.trim() || 'Thanks! Your message has been sent.'}
        </p>
      )}
    </div>
  );
}
