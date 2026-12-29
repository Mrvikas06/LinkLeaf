import { z } from 'zod';
import type { SeoSettings } from '@/features/public/types';

export const seoSchema = z.object({
  title: z.string().trim().max(70, 'SEO title must be 70 characters or less').optional(),
  description: z
    .string()
    .trim()
    .max(160, 'SEO description must be 160 characters or less')
    .optional(),
  noIndex: z.boolean().optional(),
});

export type SeoInput = z.infer<typeof seoSchema>;

/**
 * Strips empty strings and returns a clean SEO settings object for storage.
 */
export function normalizeSeoSettings(input: SeoInput | undefined): SeoSettings {
  if (!input) {
    return {};
  }

  const title = input.title?.trim();
  const description = input.description?.trim();

  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    ...(input.noIndex ? { noIndex: true } : {}),
  };
}
