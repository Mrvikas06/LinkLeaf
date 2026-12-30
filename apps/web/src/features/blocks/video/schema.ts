import { z } from 'zod';
import { parseVideoEmbedUrl } from './embed';

export const videoBlockSchema = z.object({
  title: z.string().trim().max(80, 'Title is too long').optional().default(''),
  url: z
    .string()
    .trim()
    .min(1, 'Video URL is required')
    .max(2048, 'URL is too long')
    .refine((val) => parseVideoEmbedUrl(val) !== null, {
      message: 'Only YouTube and Vimeo URLs are supported',
    }),
});

export type VideoBlockData = z.infer<typeof videoBlockSchema>;
