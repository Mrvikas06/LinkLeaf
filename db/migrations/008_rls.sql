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
