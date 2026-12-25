CREATE TABLE IF NOT EXISTS blocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id uuid NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
  type text NOT NULL,
  position integer NOT NULL DEFAULT 0,
  visible boolean NOT NULL DEFAULT true,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT blocks_position_non_negative CHECK (position >= 0),
  CONSTRAINT blocks_data_object CHECK (jsonb_typeof(data) = 'object'),
  CONSTRAINT blocks_type_valid CHECK (
    type IN (
      'link',
      'visual_card',
      'video',
      'music',
      'image',
      'offer',
      'pdf_resume',
      'download',
      'contact'
    )
  )
);
