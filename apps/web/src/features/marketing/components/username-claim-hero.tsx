'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';
import { buildSignupHref } from '../design-choice';

/**
 * Warm editorial hero section with inline username claim form redirecting to /signup.
 */
export function UsernameClaimHero() {
  const router = useRouter();
  const [username, setUsername] = React.useState('');

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const cleaned = username
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '');
    router.push(buildSignupHref({ username: cleaned }));
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 text-center sm:py-24">
      <p className="inline-flex rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1 font-mono text-xs font-medium text-[var(--color-text-muted)]">
        Free forever &middot; Open source &middot; No tracking cookies
      </p>

      <h1 className="mx-auto mt-6 max-w-4xl font-serif text-[clamp(48px,7vw,92px)] leading-none font-normal tracking-[-0.02em] text-[var(--color-text)]">
        One calm page for everything you share
      </h1>

      <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">
        Collect your links, essays, music, PDF resume, downloads, and contact notes in a warm
        editorial link-in-bio built for craft.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-10 flex max-w-lg flex-col gap-3 sm:flex-row"
      >
        <label className="flex min-h-[48px] flex-1 items-center rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 text-sm text-[var(--color-text-muted)] focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-[var(--color-accent)]">
          <span className="shrink-0 font-mono text-xs">linkleaf/</span>
          <input
            type="text"
            aria-label="Choose your username"
            placeholder="yourname"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="min-w-0 flex-1 bg-transparent pl-1 text-base text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)]"
          />
        </label>
        <Button type="submit">Claim your page</Button>
      </form>
    </section>
  );
}
