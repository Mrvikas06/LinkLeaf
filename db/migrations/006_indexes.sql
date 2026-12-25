CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email_lower ON users (lower(email));
CREATE UNIQUE INDEX IF NOT EXISTS idx_profiles_username_lower ON profiles (lower(username));
CREATE INDEX IF NOT EXISTS idx_pages_profile_published ON pages (profile_id, published);

CREATE INDEX IF NOT EXISTS idx_blocks_page_position ON blocks (page_id, position);
CREATE INDEX IF NOT EXISTS idx_blocks_page_visible_position ON blocks (page_id, visible, position);

CREATE INDEX IF NOT EXISTS idx_events_page_created_at ON events (page_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_events_block_created_at ON events (block_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_events_page_visitor_hash ON events (page_id, visitor_hash);

CREATE INDEX IF NOT EXISTS idx_messages_page_read_created ON messages (page_id, read, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_block_created_at ON leads (block_id, created_at DESC);
