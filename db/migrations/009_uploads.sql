CREATE TABLE IF NOT EXISTS uploads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  bucket text NOT NULL,
  file_key text NOT NULL UNIQUE,
  mime_type text NOT NULL,
  size_bytes integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uploads_bucket_valid CHECK (bucket IN ('avatars', 'media', 'downloads')),
  CONSTRAINT uploads_size_limit CHECK (
    (bucket IN ('avatars', 'media') AND size_bytes > 0 AND size_bytes <= 2097152)
    OR (bucket = 'downloads' AND size_bytes > 0 AND size_bytes <= 5242880)
  )
);

CREATE INDEX IF NOT EXISTS idx_uploads_user_bucket ON uploads (user_id, bucket);

ALTER TABLE uploads ENABLE ROW LEVEL SECURITY;
ALTER TABLE uploads FORCE ROW LEVEL SECURITY;

CREATE POLICY uploads_public_media_select ON uploads
  FOR SELECT USING (bucket IN ('avatars', 'media'));

CREATE POLICY uploads_owner_select ON uploads
  FOR SELECT USING (user_id = app_user_id() OR is_server_role());

CREATE POLICY uploads_owner_insert ON uploads
  FOR INSERT WITH CHECK (user_id = app_user_id() OR is_server_role());

CREATE POLICY uploads_owner_delete ON uploads
  FOR DELETE USING (user_id = app_user_id());
