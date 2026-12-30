import { describe, expect, it } from 'vitest';
import { parseUnfurledHtml } from './html';

describe('parseUnfurledHtml', () => {
  it('extracts OpenGraph metadata and resolves relative image URLs', () => {
    const html = `
      <html>
        <head>
          <meta property="og:title" content="Quiet &amp; Warm Notes" />
          <meta property="og:description" content="Essays on independent publishing." />
          <meta property="og:image" content="/images/cover.png" />
        </head>
      </html>
    `;

    expect(parseUnfurledHtml(html, 'https://example.com/posts/1')).toEqual({
      title: 'Quiet & Warm Notes',
      description: 'Essays on independent publishing.',
      imageUrl: 'https://example.com/images/cover.png',
    });
  });

  it('falls back to title/meta description and drops javascript: images', () => {
    const html = `
      <html>
        <head>
          <title>Fallback Title</title>
          <meta name="description" content="Fallback description." />
          <meta property="og:image" content="javascript:alert(1)" />
        </head>
      </html>
    `;

    expect(parseUnfurledHtml(html, 'https://example.com')).toEqual({
      title: 'Fallback Title',
      description: 'Fallback description.',
      imageUrl: null,
    });
  });
});
