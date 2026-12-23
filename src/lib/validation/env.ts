import { z } from 'zod';

export const envSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1).optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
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
