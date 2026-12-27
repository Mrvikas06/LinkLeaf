'use client';

import * as React from 'react';
import { useAutosave } from '@/features/editor/hooks/use-autosave';
import type { EditorDraft } from '@/features/editor/types';
import { AvatarUpload } from './avatar-upload';
import { BlockList } from './block-list';
import { EditorShell } from './editor-shell';
import { PhonePreview } from './phone-preview';
import { ProfileForm } from './profile-form';

/**
 * Interactive editor workspace connecting ProfileForm, AvatarUpload, BlockList, PhonePreview, and autosave.
 */
export function EditorWorkspace({ initialDraft }: { initialDraft: EditorDraft }) {
  const [draft, setDraft] = React.useState<EditorDraft>(initialDraft);

  const saveDraft = React.useCallback(async (nextDraft: EditorDraft) => {
    const res = await fetch('/api/editor/draft', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        profile: {
          name: nextDraft.profile.name,
          bio: nextDraft.profile.bio,
          avatar_url: nextDraft.profile.avatar_url,
        },
        blocks: nextDraft.blocks,
      }),
    });
    return res.ok;
  }, []);

  const { status, error } = useAutosave(draft, saveDraft);

  return (
    <EditorShell
      initialDraft={draft}
      saveStatus={status}
      saveError={error}
      editorContent={
        <>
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
          <BlockList
            blocks={draft.blocks}
            onChange={(blocks) => setDraft((prev) => ({ ...prev, blocks }))}
          />
        </>
      }
      previewContent={<PhonePreview draft={draft} />}
    />
  );
}
