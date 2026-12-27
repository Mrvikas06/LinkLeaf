import { z } from 'zod';
import { safeLinkSchema } from '@/lib/validation';

export const linkBlockSchema = z.object({
  title: z.string().trim().min(1, 'Link title is required').max(80, 'Title is too long'),
  url: safeLinkSchema,
  subtitle: z.string().trim().max(120, 'Subtitle is too long').optional().default(''),
});

export type LinkBlockData = z.infer<typeof linkBlockSchema>;
