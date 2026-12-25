import { Pool, type PoolClient, type QueryResult, type QueryResultRow } from 'pg';

const globalForDb = globalThis as unknown as {
  __linkleafPool?: Pool;
};

/**
 * Returns the PostgreSQL connection string from the environment.
 */
export function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL is not configured');
  }
  return url;
}

/**
 * Returns a shared PostgreSQL connection pool.
 */
export function getPool(): Pool {
  if (!globalForDb.__linkleafPool) {
    globalForDb.__linkleafPool = new Pool({
      connectionString: getDatabaseUrl(),
      max: 10,
      connectionTimeoutMillis: 5000,
      idleTimeoutMillis: 30000,
    });
  }
  return globalForDb.__linkleafPool;
}

/**
 * Executes a parameterized SQL query against the shared pool.
 */
export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[],
): Promise<QueryResult<T>> {
  return getPool().query<T>(text, params);
}

/**
 * Runs a callback inside a transaction scoped to a specific user ID for Postgres RLS.
 */
export async function withUserContext<T>(
  userId: string | null,
  fn: (client: PoolClient) => Promise<T>,
): Promise<T> {
  const client = await getPool().connect();
  try {
    await client.query('BEGIN');
    await client.query("SELECT set_config('app.current_user_id', $1, true)", [userId ?? '']);
    await client.query("SELECT set_config('app.server_role', 'false', true)");
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

/**
 * Runs a callback inside a transaction with server-role context for server-only inserts.
 */
export async function withServerContext<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await getPool().connect();
  try {
    await client.query('BEGIN');
    await client.query("SELECT set_config('app.current_user_id', '', true)");
    await client.query("SELECT set_config('app.server_role', 'true', true)");
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}
