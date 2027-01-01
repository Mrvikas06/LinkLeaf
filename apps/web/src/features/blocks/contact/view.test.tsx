import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ContactBlockView } from './view';

describe('ContactBlockView', () => {
  it('submits contact message to /api/contact and displays success message', async () => {
    const fetchMock = vi.fn(
      async () => new Response(JSON.stringify({ ok: true }), { status: 201 }),
    );
    vi.stubGlobal('fetch', fetchMock);

    render(
      <ContactBlockView
        pageId="11111111-1111-4111-8111-111111111111"
        data={{
          heading: 'Get in touch',
          description: 'Always happy to chat.',
          submitLabel: 'Send note',
          successMessage: 'Message received!',
        }}
      />,
    );

    fireEvent.change(screen.getByLabelText('Your name'), { target: { value: 'Alex' } });
    fireEvent.change(screen.getByLabelText('Your email'), {
      target: { value: 'alex@example.com' },
    });
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hi there!' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send note' }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Message received!');
    });

    vi.unstubAllGlobals();
  });
});
