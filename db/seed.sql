-- Fictional seed data for Linkleaf local development
BEGIN;

SELECT set_config('app.server_role', 'true', true);

INSERT INTO users (id, email, password_hash)
VALUES
  ('11111111-1111-4111-8111-111111111111', 'ada@linkleaf.example', NULL),
  ('22222222-2222-4222-8222-222222222222', 'marcus@linkleaf.example', NULL)
ON CONFLICT (id) DO NOTHING;

INSERT INTO profiles (user_id, username, name, bio, socials)
VALUES
  (
    '11111111-1111-4111-8111-111111111111',
    'ada-lovelace',
    'Ada Lovelace',
    'Writing essays on computation, music, and early machines.',
    '{"github":"https://github.com/example","website":"https://example.com"}'::jsonb
  ),
  (
    '22222222-2222-4222-8222-222222222222',
    'marcus-reed',
    'Marcus Reed',
    'Independent ceramicist and studio notes.',
    '{"instagram":"https://instagram.com/example"}'::jsonb
  )
ON CONFLICT (user_id) DO NOTHING;

INSERT INTO pages (id, profile_id, theme, font, corner, layout, seo, published)
VALUES
  (
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    '11111111-1111-4111-8111-111111111111',
    'paper-sage',
    'newsreader',
    'rounded-lg',
    'card',
    '{"title":"Ada Lovelace — Notes & Links","description":"Essays on analytical engines."}'::jsonb,
    true
  ),
  (
    'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',
    '22222222-2222-4222-8222-222222222222',
    'warm-clay',
    'instrument-sans',
    'pill',
    'plain',
    '{"title":"Marcus Reed Studio"}'::jsonb,
    false
  )
ON CONFLICT (id) DO NOTHING;

COMMIT;
