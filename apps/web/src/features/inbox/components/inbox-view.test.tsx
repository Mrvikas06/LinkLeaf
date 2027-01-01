import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { InboxView } from './inbox-view';

describe('InboxView', () => {
  it('renders messages, toggles read state, and deletes a message', async () => {
    const fetchMock = vi.fn(
      async () => new Response(JSON.stringify({ ok: true }), { status: 200 }),
    );
    vi.stubGlobal('fetch', fetchMock);

    render(
      <InboxView
        initialMessages={[
          {
            id: 'm1',
            pageId: 'p1',
            name: 'Samira',
            email: 'samira@example.com',
            body: 'Loved your recent zine!',
            read: false,
            createdAt: '2026-01-01T00:00:00.000Z',
          },
        ]}
      />,
    );

    expect(screen.getByText('Unread')).toBeInTheDocument();
    expect(screen.getByText('Loved your recent zine!')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Mark read' }));
    await waitFor(() => {
      expect(screen.queryByText('Unread')).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    await waitFor(() => {
      expect(screen.getByText('No messages yet')).toBeInTheDocument();
    });

    vi.unstubAllGlobals();
  });
});
