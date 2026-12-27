import { z } from 'zod';

const avatarUrlSchema = z
  .string()
  .trim()
  .max(2048, 'Avatar URL is too long')
  .refine(
    (value) =>
      value === '' ||
      value.startsWith('/api/uploads/') ||
      value.startsWith('https://') ||
      value.startsWith('http://'),
    { message: 'Avatar URL must be an uploaded asset or http(s) URL' },
  )
  .nullable()
  .optional();

export const profileUpdateSchema = z.object({
  name: z.string().trim().min(1, 'Display name is required').max(80, 'Name is too long'),
  bio: z.string().trim().max(300, 'Bio must be 300 characters or fewer').default(''),
  avatar_url: avatarUrlSchema,
});

export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>;
