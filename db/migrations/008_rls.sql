CREATE OR REPLACE FUNCTION app_user_id()
RETURNS uuid
LANGUAGE sql
STABLE
AS $$
  SELECT nullif(current_setting('app.current_user_id', true), '')::uuid;
$$;

CREATE OR REPLACE FUNCTION is_server_role()
RETURNS boolean
LANGUAGE sql
STABLE
AS $$
  SELECT coalesce(current_setting('app.server_role', true) = 'true', false);
$$;

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE users FORCE ROW LEVEL SECURITY;

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles FORCE ROW LEVEL SECURITY;

ALTER TABLE pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE pages FORCE ROW LEVEL SECURITY;

ALTER TABLE blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE blocks FORCE ROW LEVEL SECURITY;

ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE events FORCE ROW LEVEL SECURITY;

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages FORCE ROW LEVEL SECURITY;

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads FORCE ROW LEVEL SECURITY;

-- Users: owners read/update/delete own row; server routes handle registration
CREATE POLICY users_owner_select ON users
  FOR SELECT USING (id = app_user_id() OR is_server_role());

CREATE POLICY users_server_insert ON users
  FOR INSERT WITH CHECK (is_server_role());

CREATE POLICY users_owner_update ON users
  FOR UPDATE USING (id = app_user_id()) WITH CHECK (id = app_user_id());

CREATE POLICY users_owner_delete ON users
  FOR DELETE USING (id = app_user_id());

-- Profiles: owners read/write own row; public reads profiles that have a published page
CREATE POLICY profiles_owner_select ON profiles
  FOR SELECT USING (user_id = app_user_id() OR is_server_role());

CREATE POLICY profiles_public_published_select ON profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM pages
      WHERE pages.profile_id = profiles.user_id
        AND pages.published = true
    )
  );

CREATE POLICY profiles_owner_insert ON profiles
  FOR INSERT WITH CHECK (user_id = app_user_id() OR is_server_role());

CREATE POLICY profiles_owner_update ON profiles
  FOR UPDATE USING (user_id = app_user_id()) WITH CHECK (user_id = app_user_id());

CREATE POLICY profiles_owner_delete ON profiles
  FOR DELETE USING (user_id = app_user_id());

-- Pages: owners read/write own row; public reads only published pages
CREATE POLICY pages_owner_select ON pages
  FOR SELECT USING (profile_id = app_user_id() OR is_server_role());

CREATE POLICY pages_public_select ON pages
  FOR SELECT USING (published = true);

CREATE POLICY pages_owner_insert ON pages
  FOR INSERT WITH CHECK (profile_id = app_user_id() OR is_server_role());

CREATE POLICY pages_owner_update ON pages
  FOR UPDATE USING (profile_id = app_user_id()) WITH CHECK (profile_id = app_user_id());

CREATE POLICY pages_owner_delete ON pages
  FOR DELETE USING (profile_id = app_user_id());

-- Blocks: owners read/write own blocks; public reads only visible blocks on published pages
CREATE POLICY blocks_owner_select ON blocks
  FOR SELECT USING (
    is_server_role()
    OR EXISTS (
      SELECT 1 FROM pages
      WHERE pages.id = blocks.page_id
        AND pages.profile_id = app_user_id()
    )
  );

CREATE POLICY blocks_public_select ON blocks
  FOR SELECT USING (
    visible = true
    AND EXISTS (
      SELECT 1 FROM pages
      WHERE pages.id = blocks.page_id
        AND pages.published = true
    )
  );

CREATE POLICY blocks_owner_insert ON blocks
  FOR INSERT WITH CHECK (
    is_server_role()
    OR EXISTS (
      SELECT 1 FROM pages
      WHERE pages.id = blocks.page_id
        AND pages.profile_id = app_user_id()
    )
  );

CREATE POLICY blocks_owner_update ON blocks
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM pages
      WHERE pages.id = blocks.page_id
        AND pages.profile_id = app_user_id()
    )
  ) WITH CHECK (
    EXISTS (
      SELECT 1 FROM pages
      WHERE pages.id = blocks.page_id
        AND pages.profile_id = app_user_id()
    )
  );

CREATE POLICY blocks_owner_delete ON blocks
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM pages
      WHERE pages.id = blocks.page_id
        AND pages.profile_id = app_user_id()
    )
  );

-- Events: owners read own page events; server routes only insert
CREATE POLICY events_owner_select ON events
  FOR SELECT USING (
    is_server_role()
    OR EXISTS (
      SELECT 1 FROM pages
      WHERE pages.id = events.page_id
        AND pages.profile_id = app_user_id()
    )
  );

CREATE POLICY events_server_insert ON events
  FOR INSERT WITH CHECK (is_server_role());

-- Messages: owners read, mark read, and delete own messages; server routes only insert
CREATE POLICY messages_owner_select ON messages
  FOR SELECT USING (
    is_server_role()
    OR EXISTS (
      SELECT 1 FROM pages
      WHERE pages.id = messages.page_id
        AND pages.profile_id = app_user_id()
    )
  );

CREATE POLICY messages_owner_update ON messages
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM pages
      WHERE pages.id = messages.page_id
        AND pages.profile_id = app_user_id()
    )
  ) WITH CHECK (
    EXISTS (
      SELECT 1 FROM pages
      WHERE pages.id = messages.page_id
        AND pages.profile_id = app_user_id()
    )
  );

CREATE POLICY messages_owner_delete ON messages
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM pages
      WHERE pages.id = messages.page_id
        AND pages.profile_id = app_user_id()
    )
  );

CREATE POLICY messages_server_insert ON messages
  FOR INSERT WITH CHECK (is_server_role());

-- Leads: owners read own block leads; server routes only insert
CREATE POLICY leads_owner_select ON leads
  FOR SELECT USING (
    is_server_role()
    OR EXISTS (
      SELECT 1 FROM blocks
      JOIN pages ON pages.id = blocks.page_id
      WHERE blocks.id = leads.block_id
        AND pages.profile_id = app_user_id()
    )
  );

CREATE POLICY leads_server_insert ON leads
  FOR INSERT WITH CHECK (is_server_role());
