import { z } from 'zod';
import { safeHttpUrlSchema } from '@/lib/validation';

const resumeUrlSchema = z
  .string()
  .trim()
  .min(1, 'PDF file is required')
  .max(2048, 'File URL is too long')
  .refine((val) => val.startsWith('/api/resume/') || safeHttpUrlSchema.safeParse(val).success, {
    message: 'Resume must be an uploaded PDF or valid http/https URL',
  });

export const pdfResumeBlockSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(80, 'Title is too long'),
  subtitle: z.string().trim().max(140, 'Subtitle is too long').optional().default(''),
  fileUrl: resumeUrlSchema,
});

export type PdfResumeBlockData = z.infer<typeof pdfResumeBlockSchema>;
