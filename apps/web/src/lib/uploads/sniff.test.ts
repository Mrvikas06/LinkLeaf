import { describe, expect, it } from 'vitest';
import { MAX_IMAGE_UPLOAD_BYTES } from '@/lib/constants';
import { sniffFileType, validateImageUpload, validatePdfUpload } from './sniff';

describe('upload magic-byte sniffer', () => {
  it('detects valid PNG, JPEG, and PDF headers', () => {
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);
    const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0]);
    const pdf = new TextEncoder().encode('%PDF-1.7');

    expect(validateImageUpload(png)).toEqual({
      ok: true,
      mimeType: 'image/png',
      extension: 'png',
    });
    expect(validateImageUpload(jpg)).toEqual({
      ok: true,
      mimeType: 'image/jpeg',
      extension: 'jpg',
    });
    expect(validatePdfUpload(pdf)).toEqual({
      ok: true,
      mimeType: 'application/pdf',
      extension: 'pdf',
    });
  });

  it('rejects spoofed HTML/SVG payloads disguised as images', () => {
    const htmlPayload = new TextEncoder().encode('<html><script>alert(1)</script></html>');
    expect(sniffFileType(htmlPayload)).toBeNull();
    expect(validateImageUpload(htmlPayload)).toEqual({
      ok: false,
      error: 'Only PNG, JPEG, WebP, or GIF images are allowed',
    });
  });

  it('rejects oversized images over 2 MB', () => {
    const bigPng = new Uint8Array(MAX_IMAGE_UPLOAD_BYTES + 1);
    bigPng.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    expect(validateImageUpload(bigPng)).toEqual({
      ok: false,
      error: 'Image must be 2 MB or smaller',
    });
  });
});
