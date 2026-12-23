import { describe, expect, it } from 'vitest';
import {
  APP_NAME,
  MAX_IMAGE_UPLOAD_BYTES,
  MAX_PDF_UPLOAD_BYTES,
  isReservedUsername,
} from './constants';

describe('constants', () => {
  it('defines expected upload limits and app name', () => {
    expect(APP_NAME).toBe('Linkleaf');
    expect(MAX_IMAGE_UPLOAD_BYTES).toBe(2 * 1024 * 1024);
    expect(MAX_PDF_UPLOAD_BYTES).toBe(5 * 1024 * 1024);
  });

  it('flags reserved app route names regardless of casing or whitespace', () => {
    expect(isReservedUsername('editor')).toBe(true);
    expect(isReservedUsername('  LOGIN ')).toBe(true);
    expect(isReservedUsername('analytics')).toBe(true);
    expect(isReservedUsername('ada-lovelace')).toBe(false);
  });
});
