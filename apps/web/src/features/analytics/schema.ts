import { z } from 'zod';

export const trackEventSchema = z.object({
  pageId: z.string().uuid('Invalid page ID'),
  blockId: z.string().uuid('Invalid block ID').optional(),
  type: z.enum(['page_view', 'block_click']),
  referrer: z.string().max(2048).optional(),
});

export type TrackEventInput = z.infer<typeof trackEventSchema>;
