CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email_lower ON users (lower(email));
CREATE UNIQUE INDEX IF NOT EXISTS idx_profiles_username_lower ON profiles (lower(username));
CREATE INDEX IF NOT EXISTS idx_pages_profile_published ON pages (profile_id, published);

CREATE INDEX IF NOT EXISTS idx_blocks_page_position ON blocks (page_id, position);
CREATE INDEX IF NOT EXISTS idx_blocks_page_visible_position ON blocks (page_id, visible, position);
