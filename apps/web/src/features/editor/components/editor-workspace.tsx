'use client';

import * as React from 'react';
import { Button, Toast } from '@/components/ui';
import { useAutosave } from '@/features/editor/hooks/use-autosave';
import { useUndoDelete } from '@/features/editor/hooks/use-undo-delete';
import type { EditorDraft } from '@/features/editor/types';
import { AppearancePanel } from '@/features/themes/components/appearance-panel';
import { AvatarUpload } from './avatar-upload';
import { BlockList } from './block-list';
import { EditorShell } from './editor-shell';
import { PhonePreview } from './phone-preview';
import { ProfileForm } from './profile-form';
import { SeoForm } from './seo-form';
import { SocialsForm } from './socials-form';
import { UndoDeleteBanner } from './undo-delete-banner';

/**
 * Interactive editor workspace connecting profile, socials, blocks, undo, publish, and preview.
 */
export function EditorWorkspace({ initialDraft }: { initialDraft: EditorDraft }) {
  const [draft, setDraft] = React.useState<EditorDraft>(initialDraft);
  const [publishing, setPublishing] = React.useState(false);
  const [unpublishing, setUnpublishing] = React.useState(false);
  const [publishNotice, setPublishNotice] = React.useState<{
    variant: 'success' | 'error';
    message: string;
  } | null>(null);

  const { deleted, recordDelete, restore, clear } = useUndoDelete();

  const saveDraft = React.useCallback(async (nextDraft: EditorDraft) => {
    const res = await fetch('/api/editor/draft', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        profile: {
          name: nextDraft.profile.name,
          bio: nextDraft.profile.bio,
          avatar_url: nextDraft.profile.avatar_url,
          socials: nextDraft.profile.socials,
        },
        page: {
          theme: nextDraft.page.theme,
          font: nextDraft.page.font,
          corner: nextDraft.page.corner,
          layout: nextDraft.page.layout,
          seo: nextDraft.page.seo ?? {},
          favicon_url: nextDraft.page.favicon_url ?? null,
        },
        blocks: nextDraft.blocks,
      }),
    });
    return res.ok;
  }, []);

  const { status, error } = useAutosave(draft, saveDraft);

  async function handlePublish() {
    setPublishNotice(null);
    setPublishing(true);
    try {
      const saved = await saveDraft(draft);
      if (!saved) {
        setPublishNotice({
          variant: 'error',
          message: 'Fix validation errors before publishing.',
        });
        return;
      }

      const res = await fetch('/api/editor/publish', { method: 'POST' });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setPublishNotice({
          variant: 'error',
          message: data.error ?? 'Could not publish page.',
        });
        return;
      }

      setDraft((prev) => ({
        ...prev,
        page: { ...prev.page, published: true },
      }));
      setPublishNotice({ variant: 'success', message: 'Page published!' });
    } catch {
      setPublishNotice({
        variant: 'error',
        message: 'Network error while publishing.',
      });
    } finally {
      setPublishing(false);
    }
  }

  async function handleUnpublish() {
    setPublishNotice(null);
    setUnpublishing(true);
    try {
      const res = await fetch('/api/editor/unpublish', { method: 'POST' });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setPublishNotice({
          variant: 'error',
          message: data.error ?? 'Could not unpublish page.',
        });
        return;
      }

      setDraft((prev) => ({
        ...prev,
        page: { ...prev.page, published: false },
      }));
      setPublishNotice({ variant: 'success', message: 'Page taken offline.' });
    } catch {
      setPublishNotice({
        variant: 'error',
        message: 'Network error while unpublishing.',
      });
    } finally {
      setUnpublishing(false);
    }
  }

  return (
    <EditorShell
      initialDraft={draft}
      saveStatus={status}
      saveError={error}
      publishSlot={
        <div className="flex items-center gap-2">
          {draft.page.published && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              loading={unpublishing}
              disabled={publishing}
              onClick={handleUnpublish}
            >
              Unpublish
            </Button>
          )}
          <Button
            type="button"
            size="sm"
            loading={publishing}
            disabled={unpublishing}
            onClick={handlePublish}
          >
            Publish
          </Button>
        </div>
      }
      editorContent={
        <>
          {publishNotice && (
            <Toast
              variant={publishNotice.variant}
              message={publishNotice.message}
              onDismiss={() => setPublishNotice(null)}
            />
          )}

          <ProfileForm
            profile={draft.profile}
            onChange={(profile) => setDraft((prev) => ({ ...prev, profile }))}
            avatarSlot={
              <AvatarUpload
                avatarUrl={draft.profile.avatar_url}
                name={draft.profile.name}
                onUploaded={(avatar_url) =>
                  setDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, avatar_url },
                  }))
                }
              />
            }
          />

          <SocialsForm
            socials={draft.profile.socials}
            onChange={(socials) =>
              setDraft((prev) => ({
                ...prev,
                profile: { ...prev.profile, socials },
              }))
            }
          />

          {deleted && (
            <UndoDeleteBanner
              title={String(deleted.block.data.title ?? '')}
              onUndo={() => setDraft((prev) => ({ ...prev, blocks: restore(prev.blocks) }))}
              onDismiss={clear}
            />
          )}

          <BlockList
            blocks={draft.blocks}
            onChange={(blocks) => setDraft((prev) => ({ ...prev, blocks }))}
            onDeleteBlock={(block, index) => recordDelete(block, index)}
          />

          <AppearancePanel
            appearance={{
              theme: draft.page.theme,
              font: draft.page.font,
              corner: draft.page.corner,
              layout: draft.page.layout,
            }}
            savedAppearance={{
              theme: initialDraft.page.theme,
              font: initialDraft.page.font,
              corner: initialDraft.page.corner,
              layout: initialDraft.page.layout,
            }}
            onChange={(nextAppearance) =>
              setDraft((prev) => ({
                ...prev,
                page: { ...prev.page, ...nextAppearance },
              }))
            }
          />

          <SeoForm
            seo={draft.page.seo ?? {}}
            faviconUrl={draft.page.favicon_url ?? null}
            onChangeSeo={(seo) =>
              setDraft((prev) => ({
                ...prev,
                page: { ...prev.page, seo },
              }))
            }
            onChangeFavicon={(favicon_url) =>
              setDraft((prev) => ({
                ...prev,
                page: { ...prev.page, favicon_url },
              }))
            }
          />
        </>
      }
      previewContent={<PhonePreview draft={draft} />}
    />
  );
}
