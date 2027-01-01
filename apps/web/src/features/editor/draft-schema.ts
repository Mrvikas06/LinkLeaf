import { z } from 'zod';
import { contactBlockSchema } from '@/features/blocks/contact/schema';
import { downloadBlockSchema } from '@/features/blocks/download/schema';
import { imageBlockSchema } from '@/features/blocks/image/schema';
import { linkBlockSchema } from '@/features/blocks/link/schema';
import { musicBlockSchema } from '@/features/blocks/music/schema';
import { offerBlockSchema } from '@/features/blocks/offer/schema';
import { pdfResumeBlockSchema } from '@/features/blocks/pdf_resume/schema';
import { videoBlockSchema } from '@/features/blocks/video/schema';
import { visualCardBlockSchema } from '@/features/blocks/visual_card/schema';
import { appearanceSchema } from '@/features/themes';
import { profileUpdateSchema } from './schemas';
import { seoSchema } from './seo-schema';
import { socialsSchema } from './socials-schema';

const baseBlock = {
  id: z.string().uuid('Invalid block ID'),
  position: z.number().int().min(0),
  visible: z.boolean(),
};

export const draftBlockSchema = z.discriminatedUnion('type', [
  z.object({ ...baseBlock, type: z.literal('link'), data: linkBlockSchema }),
  z.object({ ...baseBlock, type: z.literal('visual_card'), data: visualCardBlockSchema }),
  z.object({ ...baseBlock, type: z.literal('video'), data: videoBlockSchema }),
  z.object({ ...baseBlock, type: z.literal('music'), data: musicBlockSchema }),
  z.object({ ...baseBlock, type: z.literal('image'), data: imageBlockSchema }),
  z.object({ ...baseBlock, type: z.literal('offer'), data: offerBlockSchema }),
  z.object({ ...baseBlock, type: z.literal('pdf_resume'), data: pdfResumeBlockSchema }),
  z.object({ ...baseBlock, type: z.literal('download'), data: downloadBlockSchema }),
  z.object({ ...baseBlock, type: z.literal('contact'), data: contactBlockSchema }),
]);

export const draftSaveSchema = z.object({
  profile: profileUpdateSchema.extend({
    socials: socialsSchema.optional(),
  }),
  page: appearanceSchema
    .partial()
    .extend({
      seo: seoSchema.optional(),
      favicon_url: z.string().nullable().optional(),
    })
    .optional(),
  blocks: z.array(draftBlockSchema).max(100, 'Maximum 100 blocks per page'),
});

export type DraftSaveInput = z.infer<typeof draftSaveSchema>;
