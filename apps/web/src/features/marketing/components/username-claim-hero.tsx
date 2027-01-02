'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { buildSignupHref } from '../design-choice';

const HIGHLIGHTS = [
  { value: '30', label: 'WCAG-AA themes' },
  { value: '9', label: 'Rich block types' },
  { value: '0', label: 'Tracking cookies' },
  { value: '100%', label: 'Free & open source' },
] as const;

/**
 * Editorial hero section with a unified username claim bar and tactile highlight cards.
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
    <section className="relative overflow-hidden border-b border-[var(--color-border)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(var(--color-border) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:py-24">
        <p className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1.5 font-mono text-xs font-medium tracking-wide text-[var(--color-text-muted)] shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-[var(--color-accent)]"
          />
          Open-source editorial link-in-bio
        </p>

        <h1 className="mx-auto mt-7 max-w-4xl font-serif text-[clamp(48px,7vw,96px)] leading-[0.98] font-normal tracking-[-0.03em] text-[var(--color-text)]">
          One calm page for <span className="text-[var(--color-accent)] italic">everything</span>{' '}
          you share
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">
          Bring your links, essays, music, PDF resume, email downloads, and contact notes together
          on a fast page that actually feels like yours.
        </p>

        <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-xl">
          <div className="flex flex-col gap-2 rounded-[16px] border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-2 shadow-[6px_6px_0_var(--color-text)] transition-transform duration-200 ease-out focus-within:-translate-y-0.5 focus-within:ring-[3px] focus-within:ring-[var(--color-accent)] focus-within:ring-offset-2 focus-within:ring-offset-[var(--color-bg)] sm:flex-row sm:items-center">
            <label className="flex min-h-[48px] min-w-0 flex-1 items-center gap-1 rounded-[10px] px-3">
              <span className="shrink-0 rounded-[8px] bg-[var(--color-surface-raised)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--color-text-muted)]">
                linkleaf/
              </span>
              <input
                type="text"
                aria-label="Choose your username"
                placeholder="yourname"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="min-w-0 flex-1 border-0 bg-transparent px-1 text-base font-medium text-[var(--color-text)] !outline-none placeholder:font-normal placeholder:text-[var(--color-text-muted)] focus:!outline-none focus-visible:!outline-none"
              />
            </label>

            <button
              type="submit"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-text)] px-6 text-sm font-semibold text-[var(--color-bg)] transition-transform duration-200 ease-out hover:-rotate-[1.5deg] active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              Claim your page
            </button>
          </div>
          <p className="mt-3 text-xs text-[var(--color-text-muted)]">
            No credit card. No paywalls. Self-host anytime under MIT.
          </p>
        </form>

        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 text-center shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
            >
              <p className="font-serif text-3xl leading-none font-normal text-[var(--color-text)]">
                {item.value}
              </p>
              <p className="mt-1.5 text-xs font-medium text-[var(--color-text-muted)]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
