'use client';

import * as React from 'react';
import { Button, Card, Toast } from '@/components/ui';
import type { InboxMessage } from '../server';

export interface InboxViewProps {
  initialMessages: InboxMessage[];
}

/**
 * Creator inbox for reading, marking read/unread, and deleting visitor messages.
 */
export function InboxView({ initialMessages }: InboxViewProps) {
  const [messages, setMessages] = React.useState<InboxMessage[]>(initialMessages);
  const [busyId, setBusyId] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const unreadCount = messages.filter((m) => !m.read).length;

  async function handleToggleRead(message: InboxMessage) {
    setError(null);
    setBusyId(message.id);
    try {
      const res = await fetch(`/api/inbox/${message.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ read: !message.read }),
      });
      if (!res.ok) {
        setError('Could not update message status.');
        return;
      }
      setMessages((prev) =>
        prev.map((item) => (item.id === message.id ? { ...item, read: !message.read } : item)),
      );
    } catch {
      setError('Network error while updating message.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id: string) {
    setError(null);
    setBusyId(id);
    try {
      const res = await fetch(`/api/inbox/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        setError('Could not delete message.');
        return;
      }
      setMessages((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setError('Network error while deleting message.');
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-[32px] leading-tight font-normal text-[var(--color-text)]">
            Inbox
          </h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            {unreadCount === 0
              ? 'All caught up.'
              : `${unreadCount} unread ${unreadCount === 1 ? 'message' : 'messages'}.`}
          </p>
        </div>
      </div>

      {error && <Toast variant="error" message={error} onDismiss={() => setError(null)} />}

      {messages.length === 0 ? (
        <Card variant="raised" className="text-center">
          <p className="text-base font-medium text-[var(--color-text)]">No messages yet</p>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            Add a Contact block in your editor to receive notes from visitors here.
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <Card key={message.id} className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-base font-semibold text-[var(--color-text)]">
                      {message.name}
                    </p>
                    {!message.read && (
                      <span className="rounded-full bg-[var(--color-accent)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-on-accent)]">
                        Unread
                      </span>
                    )}
                  </div>
                  <a
                    href={`mailto:${message.email}`}
                    className="text-sm text-[var(--color-accent)] underline underline-offset-2"
                  >
                    {message.email}
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    disabled={busyId === message.id}
                    onClick={() => handleToggleRead(message)}
                  >
                    {message.read ? 'Mark unread' : 'Mark read'}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    disabled={busyId === message.id}
                    onClick={() => handleDelete(message.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>

              <p className="text-sm leading-relaxed whitespace-pre-wrap text-[var(--color-text)]">
                {message.body}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
