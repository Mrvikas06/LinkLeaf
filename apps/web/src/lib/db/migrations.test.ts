import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadMigrationFiles } from './migrate';

const MIGRATIONS_DIR = resolve(process.cwd(), '../../db/migrations');

describe('PostgreSQL migrations and RLS policies', () => {
  it('loads all migration files in order and defines Section 3 tables', async () => {
    const migrations = await loadMigrationFiles(MIGRATIONS_DIR);
    expect(migrations.map((m) => m.filename)).toEqual([
      '001_profiles.sql',
      '002_pages.sql',
      '003_blocks.sql',
      '004_events.sql',
      '005_messages_leads.sql',
      '006_indexes.sql',
      '007_triggers.sql',
      '008_rls.sql',
      '009_uploads.sql',
    ]);

    const combinedSql = migrations.map((m) => m.sql).join('\n');
    for (const table of [
      'users',
      'profiles',
      'pages',
      'blocks',
      'events',
      'messages',
      'leads',
      'uploads',
    ]) {
      expect(combinedSql).toContain(`CREATE TABLE IF NOT EXISTS ${table}`);
    }
    expect(combinedSql).toContain('idx_profiles_username_lower');
    expect(combinedSql).toContain('idx_blocks_page_visible_position');
    expect(combinedSql).toContain('idx_events_page_created_at');
  });

  it('enables and forces RLS on all user-scoped tables and restricts server inserts', async () => {
    const migrations = await loadMigrationFiles(MIGRATIONS_DIR);
    const combinedSql = migrations.map((m) => m.sql).join('\n');

    for (const table of [
      'users',
      'profiles',
      'pages',
      'blocks',
      'events',
      'messages',
      'leads',
      'uploads',
    ]) {
      expect(combinedSql).toContain(`ALTER TABLE ${table} ENABLE ROW LEVEL SECURITY`);
      expect(combinedSql).toContain(`ALTER TABLE ${table} FORCE ROW LEVEL SECURITY`);
    }

    expect(combinedSql).toContain(
      'CREATE POLICY events_server_insert ON events\n  FOR INSERT WITH CHECK (is_server_role());',
    );
    expect(combinedSql).toContain(
      'CREATE POLICY messages_server_insert ON messages\n  FOR INSERT WITH CHECK (is_server_role());',
    );
    expect(combinedSql).toContain(
      'CREATE POLICY leads_server_insert ON leads\n  FOR INSERT WITH CHECK (is_server_role());',
    );
  });
});
