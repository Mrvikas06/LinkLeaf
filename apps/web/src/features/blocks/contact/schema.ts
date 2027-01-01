import { z } from 'zod';

export const contactBlockSchema = z.object({
  heading: z.string().trim().min(1, 'Heading is required').max(80, 'Heading is too long'),
  description: z.string().trim().max(180, 'Description is too long').optional().default(''),
  submitLabel: z
    .string()
    .trim()
    .max(40, 'Button label is too long')
    .optional()
    .default('Send message'),
  successMessage: z
    .string()
    .trim()
    .max(160, 'Success message is too long')
    .optional()
    .default('Thanks! Your message has been sent.'),
});

export type ContactBlockData = z.infer<typeof contactBlockSchema>;
