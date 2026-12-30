import { describe, expect, it } from 'vitest';
import { unfurlUrl } from './fetch';

const publicLookup = async () => [{ address: '93.184.216.34', family: 4 }];

describe('unfurlUrl', () => {
  it('blocks redirect attacks targeting private or metadata IPs', async () => {
    const fakeFetch: typeof fetch = async () =>
      new Response(null, {
        status: 302,
        headers: { location: 'http://169.254.169.254/latest/meta-data' },
      });

    await expect(
      unfurlUrl('https://example.com/start', { fetchFn: fakeFetch, lookupFn: publicLookup }),
    ).rejects.toThrow(/blocked/i);
  });

  it('rejects redirect loops exceeding maxRedirects', async () => {
    const fakeFetch: typeof fetch = async () =>
      new Response(null, {
        status: 302,
        headers: { location: 'https://example.com/next' },
      });

    await expect(
      unfurlUrl('https://example.com/start', {
        fetchFn: fakeFetch,
        lookupFn: publicLookup,
        maxRedirects: 2,
      }),
    ).rejects.toThrow(/Too many redirects/i);
  });

  it('rejects oversized HTML responses', async () => {
    const fakeFetch: typeof fetch = async () =>
      new Response('a'.repeat(1024), {
        status: 200,
        headers: { 'content-type': 'text/html' },
      });

    await expect(
      unfurlUrl('https://example.com/big', {
        fetchFn: fakeFetch,
        lookupFn: publicLookup,
        maxBytes: 256,
      }),
    ).rejects.toThrow(/maximum allowed size/i);
  });

  it('follows safe public redirects and returns parsed metadata', async () => {
    let calls = 0;
    const fakeFetch: typeof fetch = async () => {
      calls += 1;
      if (calls === 1) {
        return new Response(null, {
          status: 301,
          headers: { location: 'https://example.com/final' },
        });
      }
      return new Response(
        '<html><head><meta property="og:title" content="Final Page" /></head></html>',
        { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } },
      );
    };

    const meta = await unfurlUrl('https://example.com/start', {
      fetchFn: fakeFetch,
      lookupFn: publicLookup,
    });
    expect(meta.title).toBe('Final Page');
  });
});
