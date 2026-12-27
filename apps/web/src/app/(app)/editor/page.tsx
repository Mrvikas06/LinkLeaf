import { redirect } from 'next/navigation';
import { requireUser } from '@/features/auth';
import { EditorShell, loadEditorDraft } from '@/features/editor';

export default async function EditorPage() {
  const user = await requireUser();
  const draft = await loadEditorDraft(user.userId);

  if (!draft) {
    redirect('/onboarding');
  }

  return <EditorShell initialDraft={draft} />;
}
