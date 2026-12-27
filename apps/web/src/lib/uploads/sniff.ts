import { MAX_IMAGE_UPLOAD_BYTES, MAX_PDF_UPLOAD_BYTES } from '@/lib/constants';

export type AllowedImageMime = 'image/png' | 'image/jpeg' | 'image/webp' | 'image/gif';
export type AllowedUploadMime = AllowedImageMime | 'application/pdf';

const MIME_TO_EXT: Record<AllowedUploadMime, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'application/pdf': 'pdf',
};

/**
 * Inspects leading magic bytes to detect real file type (ignores client-supplied MIME/extension).
 */
export function sniffFileType(bytes: Uint8Array): AllowedUploadMime | null {
  if (bytes.length < 4) return null;

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return 'image/png';
  }

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'image/jpeg';
  }

  // GIF: GIF87a or GIF89a
  if (
    bytes.length >= 6 &&
    bytes[0] === 0x47 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x38 &&
    (bytes[4] === 0x37 || bytes[4] === 0x39) &&
    bytes[5] === 0x61
  ) {
    return 'image/gif';
  }

  // WebP: RIFF....WEBP
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return 'image/webp';
  }

  // PDF: %PDF-
  if (
    bytes.length >= 5 &&
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  ) {
    return 'application/pdf';
  }

  return null;
}

/**
 * Validates an uploaded image buffer against magic bytes and the 2 MB limit.
 */
export function validateImageUpload(
  bytes: Uint8Array,
): { ok: true; mimeType: AllowedImageMime; extension: string } | { ok: false; error: string } {
  if (bytes.byteLength === 0) {
    return { ok: false, error: 'Uploaded file is empty' };
  }
  if (bytes.byteLength > MAX_IMAGE_UPLOAD_BYTES) {
    return { ok: false, error: 'Image must be 2 MB or smaller' };
  }
  const mime = sniffFileType(bytes);
  if (!mime || mime === 'application/pdf') {
    return { ok: false, error: 'Only PNG, JPEG, WebP, or GIF images are allowed' };
  }
  return { ok: true, mimeType: mime, extension: MIME_TO_EXT[mime] };
}

/**
 * Validates an uploaded PDF buffer against magic bytes and the 5 MB limit.
 */
export function validatePdfUpload(
  bytes: Uint8Array,
): { ok: true; mimeType: 'application/pdf'; extension: 'pdf' } | { ok: false; error: string } {
  if (bytes.byteLength === 0) {
    return { ok: false, error: 'Uploaded file is empty' };
  }
  if (bytes.byteLength > MAX_PDF_UPLOAD_BYTES) {
    return { ok: false, error: 'PDF must be 5 MB or smaller' };
  }
  const mime = sniffFileType(bytes);
  if (mime !== 'application/pdf') {
    return { ok: false, error: 'Only valid PDF files are allowed' };
  }
  return { ok: true, mimeType: 'application/pdf', extension: 'pdf' };
}
