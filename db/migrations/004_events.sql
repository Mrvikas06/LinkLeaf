CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id uuid NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
  block_id uuid REFERENCES blocks(id) ON DELETE SET NULL,
  type text NOT NULL,
  visitor_hash text NOT NULL,
  referrer text,
  country text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT events_type_valid CHECK (type IN ('page_view', 'block_click')),
  CONSTRAINT events_visitor_hash_non_empty CHECK (char_length(visitor_hash) >= 16),
  CONSTRAINT events_country_code CHECK (country IS NULL OR char_length(country) = 2)
);
