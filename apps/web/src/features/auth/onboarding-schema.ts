import { z } from 'zod';
import { safeLinkSchema } from '@/lib/validation';
import { usernameSchema } from './username';

export const onboardingLinkSchema = z.object({
  title: z.string().trim().min(1, 'Link title is required').max(80, 'Link title is too long'),
  url: safeLinkSchema,
});

export const onboardingSchema = z.object({
  username: usernameSchema,
  templateId: z.enum(['creator', 'writer', 'developer']),
  name: z.string().trim().min(1, 'Display name is required').max(80, 'Name is too long'),
  bio: z.string().trim().max(300, 'Bio must be 300 characters or fewer').default(''),
  links: z.array(onboardingLinkSchema).max(5, 'Add up to 5 starter links').default([]),
});

export type OnboardingInput = z.infer<typeof onboardingSchema>;
