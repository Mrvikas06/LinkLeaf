import { z } from 'zod';
import { linkBlockSchema } from '@/features/blocks/link/schema';
import { profileUpdateSchema } from './schemas';
import { seoSchema } from './seo-schema';
import { socialsSchema } from './socials-schema';

export const draftBlockSchema = z.object({
  id: z.string().uuid('Invalid block ID'),
  type: z.literal('link'),
  position: z.number().int().min(0),
  visible: z.boolean(),
  data: linkBlockSchema,
});

export const draftSaveSchema = z.object({
  profile: profileUpdateSchema.extend({
    socials: socialsSchema.optional(),
  }),
  page: z
    .object({
      seo: seoSchema.optional(),
      favicon_url: z.string().nullable().optional(),
    })
    .optional(),
  blocks: z.array(draftBlockSchema).max(100, 'Maximum 100 blocks per page'),
});

export type DraftSaveInput = z.infer<typeof draftSaveSchema>;
