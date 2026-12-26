import { usernameSchema } from './username';

export interface SqlExecutor {
  query: (text: string, params?: unknown[]) => Promise<{ rows: Record<string, unknown>[] }>;
}

export type ClaimUsernameResult =
  { ok: true; username: string } | { ok: false; reason: 'invalid' | 'taken'; message: string };

/**
 * Returns true if the error is a PostgreSQL unique constraint violation (23505).
 */
export function isPostgresUniqueViolation(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: unknown }).code === '23505'
  );
}

/**
 * Checks whether a valid username is currently unclaimed in PostgreSQL.
 */
export async function checkUsernameAvailability(
  executor: SqlExecutor,
  rawUsername: string,
): Promise<{ available: boolean; username?: string; reason?: string }> {
  const parsed = usernameSchema.safeParse(rawUsername);
  if (!parsed.success) {
    return { available: false, reason: parsed.error.issues[0]?.message ?? 'Invalid username' };
  }

  const res = await executor.query(
    'SELECT 1 FROM profiles WHERE lower(username) = lower($1) LIMIT 1',
    [parsed.data],
  );

  if (res.rows.length > 0) {
    return { available: false, username: parsed.data, reason: 'This username is already taken' };
  }

  return { available: true, username: parsed.data };
}

/**
 * Claims a unique username for a user, handling concurrent race conditions via SQLSTATE 23505.
 */
export async function claimUsername(
  executor: SqlExecutor,
  userId: string,
  rawUsername: string,
): Promise<ClaimUsernameResult> {
  const parsed = usernameSchema.safeParse(rawUsername);
  if (!parsed.success) {
    return {
      ok: false,
      reason: 'invalid',
      message: parsed.error.issues[0]?.message ?? 'Invalid username',
    };
  }

  try {
    await executor.query(
      `INSERT INTO profiles (user_id, username)
       VALUES ($1, $2)
       ON CONFLICT (user_id) DO UPDATE SET username = EXCLUDED.username`,
      [userId, parsed.data],
    );
    return { ok: true, username: parsed.data };
  } catch (error) {
    if (isPostgresUniqueViolation(error)) {
      return {
        ok: false,
        reason: 'taken',
        message: 'That username was just claimed. Please choose another.',
      };
    }
    throw error;
  }
}
