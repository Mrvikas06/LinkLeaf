import { z } from 'zod';

const SAFE_LINK_PROTOCOLS = new Set(['http:', 'https:', 'mailto:']);
const SAFE_HTTP_PROTOCOLS = new Set(['http:', 'https:']);

/**
 * Returns true if the URL parses cleanly and uses an allowed protocol.
 */
export function hasAllowedProtocol(value: string, allowedProtocols: Set<string>): boolean {
  try {
    const parsed = new URL(value.trim());
    return allowedProtocols.has(parsed.protocol.toLowerCase());
  } catch {
    return false;
  }
}

export const safeLinkSchema = z
  .string()
  .trim()
  .min(1, 'Link URL is required')
  .max(2048, 'Link URL is too long')
  .refine((val) => hasAllowedProtocol(val, SAFE_LINK_PROTOCOLS), {
    message: 'Only http, https, and mailto links are allowed',
  });

export const safeHttpUrlSchema = z
  .string()
  .trim()
  .min(1, 'URL is required')
  .max(2048, 'URL is too long')
  .refine((val) => hasAllowedProtocol(val, SAFE_HTTP_PROTOCOLS), {
    message: 'Only http and https URLs are allowed',
  });
