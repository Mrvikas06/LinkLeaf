import {
  sniffFileType,
  validateImageUpload,
  validatePdfUpload,
  type AllowedUploadMime,
} from './sniff';

/**
 * Validates an uploaded free-download asset (PDF <= 5 MB or image <= 2 MB) by magic bytes.
 */
export function validateDownloadUpload(
  bytes: Uint8Array,
): { ok: true; mimeType: AllowedUploadMime; extension: string } | { ok: false; error: string } {
  const mime = sniffFileType(bytes);
  if (mime === 'application/pdf') {
    return validatePdfUpload(bytes);
  }
  if (mime) {
    return validateImageUpload(bytes);
  }
  return {
    ok: false,
    error: 'Only PDF (max 5 MB) or PNG/JPEG/WebP/GIF images (max 2 MB) are allowed',
  };
}
