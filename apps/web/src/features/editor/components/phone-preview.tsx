import { PageRenderer } from '@/features/blocks';
import type { EditorDraft } from '@/features/editor/types';
import { buildThemeCssVars } from '@/features/themes';

export interface PhonePreviewProps {
  draft: EditorDraft;
}

/**
 * Mobile phone frame (375px-proportioned) wrapping the shared PageRenderer.
 */
export function PhonePreview({ draft }: PhonePreviewProps) {
  return (
    <div className="mx-auto w-full max-w-[375px] rounded-[32px] border-2 border-[var(--color-text)] bg-[var(--color-bg)] p-2 shadow-[var(--shadow-emphasis)]">
      <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-[var(--color-border)]" />
      <div
        style={buildThemeCssVars(draft.page)}
        className="min-h-[540px] overflow-y-auto rounded-[24px] border border-[var(--color-border)] bg-[var(--color-bg)] p-2"
      >
        <PageRenderer profile={draft.profile} page={draft.page} blocks={draft.blocks} />
      </div>
    </div>
  );
}
