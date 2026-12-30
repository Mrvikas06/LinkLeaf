import { z } from 'zod';
import { safeLinkSchema } from '@/lib/validation';

export const offerBlockSchema = z.object({
  title: z.string().trim().min(1, 'Offer title is required').max(80, 'Title is too long'),
  description: z.string().trim().max(200, 'Description is too long').optional().default(''),
  badge: z.string().trim().max(32, 'Badge is too long').optional().default(''),
  code: z.string().trim().max(32, 'Promo code is too long').optional().default(''),
  ctaLabel: z.string().trim().max(40, 'Button label is too long').optional().default('Claim offer'),
  url: safeLinkSchema,
});

export type OfferBlockData = z.infer<typeof offerBlockSchema>;
