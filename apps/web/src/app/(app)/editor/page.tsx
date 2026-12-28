import { redirect } from 'next/navigation';
import { requireUser } from '@/features/auth/server';
import { EditorWorkspace } from '@/features/editor/components/editor-workspace';
import { loadEditorDraft } from '@/features/editor/server';

export default async function EditorPage() {
  const user = await requireUser();
  const draft = await loadEditorDraft(user.userId);

  if (!draft) {
    redirect('/onboarding');
  }

  return <EditorWorkspace initialDraft={draft} />;
}
