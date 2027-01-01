import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DownloadBlockView } from './view';

describe('DownloadBlockView', () => {
  it('submits visitor email to /api/download and shows confirmation', async () => {
    const fetchMock = vi.fn(
      async () => new Response(JSON.stringify({ ok: true }), { status: 200 }),
    );
    vi.stubGlobal('fetch', fetchMock);

    render(
      <DownloadBlockView
        blockId="block-123"
        data={{
          title: 'Free Guide',
          description: 'Get the PDF in your inbox.',
          buttonLabel: 'Send link',
          fileKey: 'downloads/u1/guide.pdf',
          fileName: 'guide.pdf',
        }}
      />,
    );

    fireEvent.change(screen.getByLabelText('Email address for download'), {
      target: { value: 'reader@example.com' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Send link' }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/expiring download link/i);
    });
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/download',
      expect.objectContaining({ method: 'POST' }),
    );

    vi.unstubAllGlobals();
  });
});
