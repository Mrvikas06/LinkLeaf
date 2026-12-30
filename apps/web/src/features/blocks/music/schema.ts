import { z } from 'zod';
import { parseMusicEmbedUrl } from './embed';

export const musicBlockSchema = z.object({
  title: z.string().trim().max(80, 'Title is too long').optional().default(''),
  url: z
    .string()
    .trim()
    .min(1, 'Music URL is required')
    .max(2048, 'URL is too long')
    .refine((val) => parseMusicEmbedUrl(val) !== null, {
      message: 'Only Spotify and SoundCloud URLs are supported',
    }),
});

export type MusicBlockData = z.infer<typeof musicBlockSchema>;
