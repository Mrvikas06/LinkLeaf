'use client';

import * as React from 'react';
import type { PdfResumeBlockData } from './schema';

export interface PdfResumeBlockViewProps {
  data: PdfResumeBlockData;
  onClick?: () => void;
}

/**
 * Shared PDF resume block with inline preview toggle and direct open/download link.
 */
export function PdfResumeBlockView({ data, onClick }: PdfResumeBlockViewProps) {
  const [showPreview, setShowPreview] = React.useState(false);
  const fileUrl = data.fileUrl.trim();

  if (!fileUrl) {
    return (
      <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-left text-sm text-[var(--color-text-muted)]">
        Upload a PDF resume to display it here.
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-left text-[var(--color-text)] shadow-[var(--shadow-card)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-base leading-snug font-semibold break-words">
            {data.title || 'Resume (PDF)'}
          </p>
          {data.subtitle?.trim() ? (
            <p className="text-caption mt-0.5 break-words text-[var(--color-text-muted)]">
              {data.subtitle}
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPreview((prev) => !prev)}
            aria-expanded={showPreview}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3.5 text-xs font-semibold text-[var(--color-text)] transition-colors hover:opacity-90 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            {showPreview ? 'Hide preview' : 'Preview PDF'}
          </button>
          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClick}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-button)] bg-[var(--color-text)] px-3.5 text-xs font-semibold text-[var(--color-bg)] transition-transform duration-200 ease-out hover:-rotate-[1.5deg] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            Open PDF
          </a>
        </div>
      </div>

      {showPreview ? (
        <div className="mt-4 overflow-hidden rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface-raised)]">
          <iframe
            src={fileUrl}
            title={data.title || 'PDF Resume Preview'}
            className="h-[420px] w-full border-0"
          />
        </div>
      ) : null}
    </div>
  );
}
