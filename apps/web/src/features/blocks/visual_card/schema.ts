import { z } from 'zod';
import { safeHttpUrlSchema, safeLinkSchema } from '@/lib/validation';

const optionalImageSchema = z
  .string()
  .trim()
  .max(2048, 'Image URL is too long')
  .refine(
    (val) =>
      val === '' || val.startsWith('/api/uploads/') || safeHttpUrlSchema.safeParse(val).success,
    { message: 'Image URL must be an http/https URL or uploaded media path' },
  )
  .optional()
  .default('');

export const visualCardBlockSchema = z.object({
  title: z.string().trim().min(1, 'Card title is required').max(80, 'Title is too long'),
  url: safeLinkSchema,
  subtitle: z.string().trim().max(160, 'Subtitle is too long').optional().default(''),
  imageUrl: optionalImageSchema,
});

export type VisualCardBlockData = z.infer<typeof visualCardBlockSchema>;
