import { z } from 'zod';

export const envSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
  DATABASE_URL: z.string().min(1).optional(),
  AUTH_SECRET: z.string().min(16).optional(),
  GOOGLE_CLIENT_ID: z.string().min(1).optional(),
  GOOGLE_CLIENT_SECRET: z.string().min(1).optional(),
  RESEND_API_KEY: z.string().min(1).optional(),
  ANALYTICS_SALT_SECRET: z.string().min(16).optional(),
});

export type AppEnv = z.infer<typeof envSchema>;

/**
 * Parses and validates environment variables against the application schema.
 */
export function parseEnv(input: Record<string, string | undefined>): AppEnv {
  return envSchema.parse(input);
}
