'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui';
import type { EditorDraft, SaveStatus } from '@/features/editor/types';

export interface EditorShellProps {
  initialDraft: EditorDraft;
  saveStatus?: SaveStatus;
  saveError?: string | null;
  publishSlot?: React.ReactNode;
  editorContent?: React.ReactNode;
  previewContent?: React.ReactNode;
}

const SAVE_STATUS_LABELS: Record<SaveStatus, string> = {
  idle: 'All changes saved',
  saving: 'Saving draft…',
  saved: 'Draft saved',
  error: 'Save failed',
};

/**
 * Split-screen editor shell with mobile Edit/Preview tabs at 375px.
 */
export function EditorShell({
  initialDraft,
  saveStatus = 'idle',
  saveError,
  publishSlot,
  editorContent,
  previewContent,
}: EditorShellProps) {
  const [mobileTab, setMobileTab] = React.useState<'edit' | 'preview'>('edit');

  return (
    <main className="container-editorial py-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-h3">@{initialDraft.profile.username}</h1>
          <p className="text-caption text-[var(--color-text-muted)]">
            {initialDraft.page.published ? 'Published' : 'Draft only'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            role="status"
            className={`text-caption font-medium ${
              saveStatus === 'error'
                ? 'text-[var(--color-error)]'
                : 'text-[var(--color-text-muted)]'
            }`}
          >
            {saveError ?? SAVE_STATUS_LABELS[saveStatus]}
          </span>
          {initialDraft.page.published && (
            <Link
              href={`/${initialDraft.profile.username}`}
              className="text-small font-semibold text-[var(--color-accent)] underline underline-offset-4"
            >
              View live
            </Link>
          )}
          {publishSlot}
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Editor view"
        className="mb-6 grid grid-cols-2 gap-2 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] p-1 lg:hidden"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'edit'}
          onClick={() => setMobileTab('edit')}
          className={`min-h-[44px] rounded-[var(--radius-input)] text-sm font-semibold focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] ${
            mobileTab === 'edit'
              ? 'bg-[var(--color-text)] text-[var(--color-bg)]'
              : 'text-[var(--color-text)]'
          }`}
        >
          Edit
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'preview'}
          onClick={() => setMobileTab('preview')}
          className={`min-h-[44px] rounded-[var(--radius-input)] text-sm font-semibold focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] ${
            mobileTab === 'preview'
              ? 'bg-[var(--color-text)] text-[var(--color-bg)]'
              : 'text-[var(--color-text)]'
          }`}
        >
          Preview
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start">
        <section
          aria-label="Editor controls"
          className={mobileTab === 'edit' ? 'block space-y-6' : 'hidden space-y-6 lg:block'}
        >
          {editorContent ?? (
            <Card>
              <p className="text-body text-[var(--color-text-muted)]">
                Profile and blocks editor loading…
              </p>
            </Card>
          )}
        </section>

        <aside
          aria-label="Live phone preview"
          className={
            mobileTab === 'preview'
              ? 'block lg:sticky lg:top-6'
              : 'hidden lg:sticky lg:top-6 lg:block'
          }
        >
          {previewContent ?? (
            <Card variant="raised">
              <p className="text-small text-center text-[var(--color-text-muted)]">
                Phone preview ready
              </p>
            </Card>
          )}
        </aside>
      </div>
    </main>
  );
}
