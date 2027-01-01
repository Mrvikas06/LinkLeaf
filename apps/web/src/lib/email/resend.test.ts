import { describe, expect, it, vi } from 'vitest';
import { sendDownloadEmail } from './resend';

describe('sendDownloadEmail', () => {
  it('posts to Resend REST API when RESEND_API_KEY is configured', async () => {
    const prevKey = process.env.RESEND_API_KEY;
    process.env.RESEND_API_KEY = 're_test_123';

    const fakeFetch = vi.fn(
      async () => new Response(JSON.stringify({ id: 'msg_1' }), { status: 200 }),
    );
    const res = await sendDownloadEmail(
      {
        to: 'reader@example.com',
        title: 'Design Checklist',
        downloadUrl: 'https://linkleaf.org/api/download?token=abc',
        creatorName: 'Maya Lin',
      },
      fakeFetch as unknown as typeof fetch,
    );

    expect(res).toEqual({ delivered: true, providerId: 'msg_1' });
    expect(fakeFetch).toHaveBeenCalledTimes(1);

    process.env.RESEND_API_KEY = prevKey;
  });

  it('returns delivered=false in dev mode when RESEND_API_KEY is unset', async () => {
    const prevKey = process.env.RESEND_API_KEY;
    delete process.env.RESEND_API_KEY;

    const res = await sendDownloadEmail({
      to: 'reader@example.com',
      title: 'Guide',
      downloadUrl: 'http://localhost:3000/api/download?token=abc',
      creatorName: 'Maya',
    });

    expect(res).toEqual({ delivered: false });
    process.env.RESEND_API_KEY = prevKey;
  });
});
