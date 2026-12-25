import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getPool } from './client';

/**
 * Reads all SQL migration files in lexical order from the given directory.
 */
export async function loadMigrationFiles(
  migrationsDir: string,
): Promise<Array<{ filename: string; sql: string }>> {
  const entries = await readdir(migrationsDir);
  const sqlFiles = entries.filter((name) => name.endsWith('.sql')).sort();
  const migrations: Array<{ filename: string; sql: string }> = [];

  for (const filename of sqlFiles) {
    const sql = await readFile(join(migrationsDir, filename), 'utf8');
    migrations.push({ filename, sql });
  }

  return migrations;
}

/**
 * Applies all unapplied SQL migrations in order inside a transaction.
 */
export async function runMigrations(migrationsDir: string): Promise<string[]> {
  const pool = getPool();
  const client = await pool.connect();
  const applied: string[] = [];

  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        filename text PRIMARY KEY,
        applied_at timestamptz NOT NULL DEFAULT now()
      );
    `);

    const existing = await client.query<{ filename: string }>(
      'SELECT filename FROM schema_migrations',
    );
    const appliedSet = new Set(existing.rows.map((row) => row.filename));
    const migrations = await loadMigrationFiles(migrationsDir);

    for (const migration of migrations) {
      if (appliedSet.has(migration.filename)) continue;

      await client.query('BEGIN');
      try {
        await client.query(migration.sql);
        await client.query('INSERT INTO schema_migrations (filename) VALUES ($1)', [
          migration.filename,
        ]);
        await client.query('COMMIT');
        applied.push(migration.filename);
      } catch (error) {
        await client.query('ROLLBACK');
        throw error;
      }
    }

    return applied;
  } finally {
    client.release();
  }
}
