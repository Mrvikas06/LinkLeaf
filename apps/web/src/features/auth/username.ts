import { z } from 'zod';
import { isReservedUsername } from '@/lib/constants';

const USERNAME_PATTERN = /^[a-z0-9][a-z0-9-]{1,30}[a-z0-9]$/;

/**
 * Normalizes a raw username input to lowercase trimmed form.
 */
export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase();
}

export const usernameSchema = z
  .string()
  .transform(normalizeUsername)
  .refine((val) => val.length >= 3 && val.length <= 32, {
    message: 'Username must be between 3 and 32 characters',
  })
  .refine((val) => USERNAME_PATTERN.test(val), {
    message:
      'Use lowercase letters, numbers, and single hyphens (start and end with a letter or number)',
  })
  .refine((val) => !val.includes('--'), {
    message: 'Username cannot contain consecutive hyphens',
  })
  .refine((val) => !isReservedUsername(val), {
    message: 'This username is reserved and cannot be claimed',
  });

export type ValidUsername = z.infer<typeof usernameSchema>;
