CREATE TABLE IF NOT EXISTS pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES profiles(user_id) ON DELETE CASCADE,
  theme text NOT NULL DEFAULT 'paper-sage',
  font text NOT NULL DEFAULT 'newsreader',
  corner text NOT NULL DEFAULT 'rounded-lg',
  layout text NOT NULL DEFAULT 'card',
  seo jsonb NOT NULL DEFAULT '{}'::jsonb,
  favicon_url text,
  published boolean NOT NULL DEFAULT false,
  published_snapshot jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT pages_profile_unique UNIQUE (profile_id),
  CONSTRAINT pages_layout_valid CHECK (layout IN ('plain', 'card')),
  CONSTRAINT pages_font_valid CHECK (font IN ('newsreader', 'instrument-sans', 'geist-mono')),
  CONSTRAINT pages_seo_object CHECK (jsonb_typeof(seo) = 'object')
);
