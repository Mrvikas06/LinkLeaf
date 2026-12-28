import { z } from 'zod';
import { safeLinkSchema } from '@/lib/validation';

export const SOCIAL_PLATFORMS = [
  { key: 'github', label: 'GitHub', placeholder: 'https://github.com/username' },
  { key: 'x', label: 'X / Twitter', placeholder: 'https://x.com/username' },
  { key: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/username' },
  { key: 'youtube', label: 'YouTube', placeholder: 'https://youtube.com/@channel' },
  { key: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/username' },
  { key: 'email', label: 'Email', placeholder: 'mailto:hello@example.com' },
  { key: 'website', label: 'Website', placeholder: 'https://example.com' },
] as const;

export type SocialPlatformKey = (typeof SOCIAL_PLATFORMS)[number]['key'];

const optionalSocialUrl = z
  .string()
  .trim()
  .refine((val) => val === '' || safeLinkSchema.safeParse(val).success, {
    message: 'Only http, https, and mailto links are allowed',
  });

export const socialsSchema = z.record(z.string(), optionalSocialUrl);

/**
 * Filters out empty social link entries and validates remaining URLs.
 */
export function normalizeSocials(input: Record<string, string>): Record<string, string> {
  const result: Record<string, string> = {};
  for (const platform of SOCIAL_PLATFORMS) {
    const raw = input[platform.key]?.trim() ?? '';
    if (raw) {
      result[platform.key] = safeLinkSchema.parse(raw);
    }
  }
  return result;
}
