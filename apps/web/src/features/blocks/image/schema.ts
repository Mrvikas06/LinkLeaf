import { z } from 'zod';
import { safeHttpUrlSchema, safeLinkSchema } from '@/lib/validation';

const requiredImageSchema = z
  .string()
  .trim()
  .min(1, 'Image URL is required')
  .max(2048, 'Image URL is too long')
  .refine((val) => val.startsWith('/api/uploads/') || safeHttpUrlSchema.safeParse(val).success, {
    message: 'Image URL must be an http/https URL or uploaded media path',
  });

const optionalLinkSchema = z
  .string()
  .trim()
  .max(2048, 'Link URL is too long')
  .refine((val) => val === '' || safeLinkSchema.safeParse(val).success, {
    message: 'Only http, https, and mailto links are allowed',
  })
  .optional()
  .default('');

export const imageBlockSchema = z.object({
  imageUrl: requiredImageSchema,
  alt: z.string().trim().min(1, 'Alt text is required').max(120, 'Alt text is too long'),
  caption: z.string().trim().max(160, 'Caption is too long').optional().default(''),
  linkUrl: optionalLinkSchema,
});

export type ImageBlockData = z.infer<typeof imageBlockSchema>;
