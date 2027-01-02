'use client';

import * as React from 'react';
import Link from 'next/link';
import { PageRenderer } from '@/features/blocks/components/page-renderer';
import { CORNER_STYLES, THEME_LIST, TITLE_FONTS, buildThemeCssVars } from '@/features/themes';
import type { PageLayout } from '@/lib/db';
import { cn } from '@/lib/utils/cn';
import { PLAYGROUND_CORNER_IDS, PLAYGROUND_THEME_IDS } from '../data';
import { buildSignupHref } from '../design-choice';

const SAMPLE_PROFILE = {
  user_id: 'playground-user',
  username: 'your-name',
  name: 'Your Name',
  bio: 'Designer, writer, and curious builder sharing notes each week.',
  avatar_url: null,
  socials: {
    website: 'https://example.com',
    github: 'https://github.com/example',
  },
};

const SAMPLE_BLOCKS = [
  {
    id: 'pg-1',
    type: 'link' as const,
    position: 0,
    visible: true,
    data: {
      title: 'Read my latest essay',
      subtitle: 'Notes on slow tools',
      url: 'https://example.com/essay',
    },
  },
  {
    id: 'pg-2',
    type: 'link' as const,
    position: 1,
    visible: true,
    data: {
      title: 'Browse my portfolio',
      subtitle: 'Selected work & case studies',
      url: 'https://example.com/work',
    },
  },
];

/**
 * Interactive landing-page theme playground carrying the selected design into /signup.
 */
export function ThemePlayground() {
  const [theme, setTheme] = React.useState<string>('paper-sage');
  const [font, setFont] = React.useState<string>('newsreader');
  const [corner, setCorner] = React.useState<string>('rounded-lg');
  const [layout, setLayout] = React.useState<PageLayout>('card');

  const themes = PLAYGROUND_THEME_IDS.map((id) => THEME_LIST.find((t) => t.id === id)).filter(
    (t): t is NonNullable<typeof t> => Boolean(t),
  );
  const corners = PLAYGROUND_CORNER_IDS.map((id) => CORNER_STYLES.find((c) => c.id === id)).filter(
    (c): c is NonNullable<typeof c> => Boolean(c),
  );

  const signupHref = buildSignupHref({ theme, font, corner, layout });

  return (
    <section id="themes" className="mx-auto max-w-6xl px-4 py-16">
      <div className="rounded-[28px] border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-6 shadow-[8px_8px_0_var(--color-text)] sm:p-10">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.14em] text-[var(--color-accent)] uppercase">
                Interactive playground
              </p>
              <h2 className="mt-2 font-serif text-[36px] leading-tight font-normal tracking-[-0.02em] text-[var(--color-text)] sm:text-[42px]">
                Try a look before you sign up
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[var(--color-text-muted)]">
                Every theme passes WCAG AA contrast checks. Pick your palette, title font, corners,
                and layout — we carry it right into your new account.
              </p>
            </div>

            <div>
              <p className="font-mono text-[11px] font-semibold tracking-wider text-[var(--color-text-muted)] uppercase">
                01 / Theme palette
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {themes.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={theme === item.id}
                    onClick={() => setTheme(item.id)}
                    style={{
                      backgroundColor: item.colors.bg,
                      borderColor: item.colors.border,
                      color: item.colors.text,
                    }}
                    className={cn(
                      'flex min-h-[52px] flex-col items-start justify-between rounded-[12px] border px-2.5 py-2 text-left text-xs font-semibold transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                      theme === item.id
                        ? 'ring-2 ring-[var(--color-accent)] ring-offset-2 ring-offset-[var(--color-surface)]'
                        : '',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-full border"
                      style={{
                        backgroundColor: item.colors.accent,
                        borderColor: item.colors.border,
                      }}
                    />
                    <span className="mt-1 truncate">{item.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] font-semibold tracking-wider text-[var(--color-text-muted)] uppercase">
                02 / Title font
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {TITLE_FONTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={font === item.id}
                    onClick={() => setFont(item.id)}
                    style={{ fontFamily: item.cssFamily }}
                    className={cn(
                      'min-h-[44px] rounded-[12px] border px-4 text-sm transition-all duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                      font === item.id
                        ? 'border-[var(--color-text)] bg-[var(--color-text)] text-[var(--color-bg)]'
                        : 'border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-text)]',
                    )}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-6">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[var(--color-text-muted)] uppercase">
                  03 / Corners
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {corners.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={corner === item.id}
                      onClick={() => setCorner(item.id)}
                      style={{ borderRadius: item.buttonRadius }}
                      className={cn(
                        'min-h-[44px] border px-3 text-xs font-semibold transition-all duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                        corner === item.id
                          ? 'border-[var(--color-text)] bg-[var(--color-text)] text-[var(--color-bg)]'
                          : 'border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-text)]',
                      )}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[var(--color-text-muted)] uppercase">
                  04 / Layout
                </p>
                <div className="mt-2.5 flex gap-2">
                  {(['card', 'plain'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={layout === option}
                      onClick={() => setLayout(option)}
                      className={cn(
                        'min-h-[44px] rounded-[12px] border px-4 text-xs font-semibold capitalize transition-all duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
                        layout === option
                          ? 'border-[var(--color-text)] bg-[var(--color-text)] text-[var(--color-bg)]'
                          : 'border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-text)]',
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href={signupHref}
              className="inline-flex min-h-[48px] items-center justify-center rounded-[12px] bg-[var(--color-text)] px-6 text-sm font-semibold text-[var(--color-bg)] shadow-[0_4px_12px_rgba(0,0,0,0.14)] transition-transform duration-200 ease-out hover:-rotate-[1.5deg] active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              Use this design
            </Link>
          </div>

          <div className="mx-auto w-full max-w-[390px] rounded-[34px] border-2 border-[var(--color-text)] bg-[var(--color-surface-raised)] p-2.5 shadow-[8px_8px_0_var(--color-text)]">
            <div
              aria-hidden="true"
              className="mx-auto mb-2.5 h-1.5 w-16 rounded-full bg-[var(--color-border)]"
            />
            <div
              style={buildThemeCssVars({ theme, font, corner })}
              className="rounded-[24px] border border-[var(--color-border)] bg-[var(--color-bg)] p-3"
            >
              <PageRenderer
                profile={SAMPLE_PROFILE}
                page={{
                  id: 'playground-page',
                  theme,
                  font,
                  corner,
                  layout,
                  published: true,
                }}
                blocks={SAMPLE_BLOCKS}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
