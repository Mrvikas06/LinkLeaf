import { describe, expect, it } from 'vitest';
import { MAX_IMAGE_UPLOAD_BYTES, MAX_PDF_UPLOAD_BYTES } from '@/lib/constants';
import { validateDownloadUpload } from './download';

describe('validateDownloadUpload', () => {
  it('accepts valid PDF up to 5 MB and PNG up to 2 MB', () => {
    const pdf = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x37]);
    expect(validateDownloadUpload(pdf)).toEqual({
      ok: true,
      mimeType: 'application/pdf',
      extension: 'pdf',
    });

    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);
    expect(validateDownloadUpload(png)).toEqual({
      ok: true,
      mimeType: 'image/png',
      extension: 'png',
    });
  });

  it('rejects disguised executables and oversized files', () => {
    const exe = new Uint8Array([0x4d, 0x5a, 0x90, 0x00]);
    expect(validateDownloadUpload(exe).ok).toBe(false);

    const bigImage = new Uint8Array(MAX_IMAGE_UPLOAD_BYTES + 1);
    bigImage.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    expect(validateDownloadUpload(bigImage).ok).toBe(false);

    const bigPdf = new Uint8Array(MAX_PDF_UPLOAD_BYTES + 1);
    bigPdf.set([0x25, 0x50, 0x44, 0x46, 0x2d]);
    expect(validateDownloadUpload(bigPdf).ok).toBe(false);
  });
});
