import Link from 'next/link';
import { requireUser } from '@/features/auth/server';
import { InboxView } from '@/features/inbox/components/inbox-view';
import { listInboxMessages } from '@/features/inbox/server';

export default async function InboxPage() {
  const session = await requireUser();
  const messages = await listInboxMessages(session.userId);

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <div className="mb-6">
        <Link
          href="/editor"
          className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--color-accent)] underline underline-offset-4"
        >
          &larr; Back to editor
        </Link>
      </div>
      <InboxView initialMessages={messages} />
    </main>
  );
}
