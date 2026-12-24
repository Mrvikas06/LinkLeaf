'use client';

import * as React from 'react';
import { Button, Card, Input, Modal, Textarea, ThemeToggle, Toast } from '@/components/ui';
import { DARK_PALETTE, LIGHT_PALETTE } from '@/lib/design/tokens';

const COLOR_SWATCHES = [
  { name: 'bg', cssVar: '--color-bg', light: LIGHT_PALETTE.bg, dark: DARK_PALETTE.bg },
  {
    name: 'surface',
    cssVar: '--color-surface',
    light: LIGHT_PALETTE.surface,
    dark: DARK_PALETTE.surface,
  },
  {
    name: 'surface-raised',
    cssVar: '--color-surface-raised',
    light: LIGHT_PALETTE.surfaceRaised,
    dark: DARK_PALETTE.surfaceRaised,
  },
  { name: 'text', cssVar: '--color-text', light: LIGHT_PALETTE.text, dark: DARK_PALETTE.text },
  {
    name: 'text-muted',
    cssVar: '--color-text-muted',
    light: LIGHT_PALETTE.textMuted,
    dark: DARK_PALETTE.textMuted,
  },
  {
    name: 'border',
    cssVar: '--color-border',
    light: LIGHT_PALETTE.border,
    dark: DARK_PALETTE.border,
  },
  {
    name: 'accent',
    cssVar: '--color-accent',
    light: LIGHT_PALETTE.accent,
    dark: DARK_PALETTE.accent,
  },
  {
    name: 'on-accent',
    cssVar: '--color-on-accent',
    light: LIGHT_PALETTE.onAccent,
    dark: DARK_PALETTE.onAccent,
  },
  { name: 'error', cssVar: '--color-error', light: LIGHT_PALETTE.error, dark: DARK_PALETTE.error },
  {
    name: 'success',
    cssVar: '--color-success',
    light: LIGHT_PALETTE.success,
    dark: DARK_PALETTE.success,
  },
];

export default function UiPreviewPage() {
  const [modalOpen, setModalOpen] = React.useState(false);
  const [showToast, setShowToast] = React.useState(true);

  return (
    <main className="container-editorial py-10">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-6">
        <div>
          <p className="text-caption font-mono text-[var(--color-text-muted)]">/dev/ui</p>
          <h1 className="text-h2 mt-1">Linkleaf Design System</h1>
        </div>
        <ThemeToggle />
      </header>

      <section className="mt-10">
        <h2 className="text-h3">Color Tokens</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {COLOR_SWATCHES.map((swatch) => (
            <div
              key={swatch.name}
              className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3"
            >
              <div
                className="h-12 w-full rounded-md border border-[var(--color-border)]"
                style={{ backgroundColor: `var(${swatch.cssVar})` }}
              />
              <p className="text-small mt-2 font-medium">{swatch.name}</p>
              <p className="text-caption font-mono text-[var(--color-text-muted)]">
                {swatch.light} / {swatch.dark}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-h3">Typography</h2>
        <Card className="mt-4 space-y-4">
          <p className="text-hero">Hero Display</p>
          <p className="text-h2">Heading Two (43px)</p>
          <p className="text-h3">Heading Three (28px)</p>
          <p className="text-body">
            Body copy in Instrument Sans (16px / 1.6). Warm, editorial, and readable at 375px.
          </p>
          <p className="text-small text-[var(--color-text-muted)]">Small UI label (14px)</p>
          <p className="text-caption text-[var(--color-text-muted)]">Caption metadata (13px)</p>
          <p className="text-small font-mono">Geist Mono: https://linkleaf.app/ada</p>
        </Card>
      </section>

      <section className="mt-10">
        <h2 className="text-h3">Buttons</h2>
        <Card className="mt-4 flex flex-wrap items-center gap-4">
          <Button variant="primary">Primary Action</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Delete</Button>
          <Button loading>Saving</Button>
          <Button disabled>Disabled</Button>
          <Button variant="secondary" error>
            Error State
          </Button>
        </Card>
      </section>

      <section className="mt-10">
        <h2 className="text-h3">Inputs &amp; Textarea</h2>
        <Card className="mt-4 grid gap-6 md:grid-cols-2">
          <Input label="Username" placeholder="ada-lovelace" hint="Your public Linkleaf handle" />
          <Input
            label="Custom URL"
            defaultValue="notaurl"
            error="Enter a valid https:// or mailto: link"
          />
          <Input label="Disabled Field" defaultValue="Read only value" disabled />
          <Textarea label="Bio" placeholder="Writer, mathematician, and builder." />
        </Card>
      </section>

      <section className="mt-10">
        <h2 className="text-h3">Cards, Modal &amp; Toasts</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-3">
          <Card interactive>
            <h3 className="text-h3">Default Card</h3>
            <p className="text-small mt-2 text-[var(--color-text-muted)]">
              20px radius, 24–30px padding, lifts 2px on hover.
            </p>
          </Card>
          <Card variant="emphasis" interactive>
            <h3 className="text-h3">Emphasis Card</h3>
            <p className="text-small mt-2 text-[var(--color-text-muted)]">
              2px border with 6px solid text-color offset shadow.
            </p>
          </Card>
          <Card error>
            <h3 className="text-h3">Error Card</h3>
            <p className="text-small mt-2 text-[var(--color-error)]">
              Validation failed for this block.
            </p>
          </Card>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button onClick={() => setModalOpen(true)}>Open Preview Modal</Button>
          <Button variant="secondary" onClick={() => setShowToast(true)}>
            Show Toast
          </Button>
        </div>

        <div className="mt-6 space-y-3">
          {showToast && (
            <Toast
              variant="success"
              message="Design tokens and contrast checks passed."
              onDismiss={() => setShowToast(false)}
            />
          )}
          <Toast variant="info" message="Draft autosaved just now." />
          <Toast variant="error" message="Could not reach preview server." />
        </div>
      </section>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Publish changes"
        description="Your public Linkleaf page will update immediately."
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setModalOpen(false)}>Publish now</Button>
          </>
        }
      >
        <Input label="SEO Title" defaultValue="Ada Lovelace — Links & Notes" />
      </Modal>
    </main>
  );
}
