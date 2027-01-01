import { z } from 'zod';

export const downloadBlockSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(80, 'Title is too long'),
  description: z.string().trim().max(180, 'Description is too long').optional().default(''),
  buttonLabel: z
    .string()
    .trim()
    .max(40, 'Button label is too long')
    .optional()
    .default('Email me the file'),
  fileKey: z
    .string()
    .trim()
    .min(1, 'Upload a downloadable file')
    .refine((val) => val.startsWith('downloads/'), {
      message: 'File must be uploaded to the private downloads bucket',
    }),
  fileName: z.string().trim().max(120, 'File name is too long').optional().default('download'),
});

export type DownloadBlockData = z.infer<typeof downloadBlockSchema>;
