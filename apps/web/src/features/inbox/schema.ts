import { z } from 'zod';

export const contactSubmissionSchema = z.object({
  pageId: z.string().uuid('Invalid page ID'),
  name: z.string().trim().min(1, 'Your name is required').max(120, 'Name is too long'),
  email: z.string().trim().email('Enter a valid email address').max(254),
  body: z
    .string()
    .trim()
    .min(1, 'Message cannot be empty')
    .max(4000, 'Message must be 4000 characters or less'),
  website: z.string().max(200).optional().default(''),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;
