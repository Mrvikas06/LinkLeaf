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

INSERT INTO blocks (id, page_id, type, position, visible, data)
VALUES
  (
    'c1111111-1111-4111-8111-111111111111',
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    'link',
    0,
    true,
    '{"title":"Read the Analytical Engine Notes","url":"https://example.com/notes"}'::jsonb
  ),
  (
    'c2222222-2222-4222-8222-222222222222',
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    'link',
    1,
    false,
    '{"title":"Unpublished Draft Link","url":"https://example.com/draft"}'::jsonb
  ),
  (
    'c3333333-3333-4333-8333-333333333333',
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    'download',
    2,
    true,
    '{"title":"Annotated Diagrams PDF","file_key":"ada/diagrams.pdf"}'::jsonb
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO events (id, page_id, block_id, type, visitor_hash, referrer, country)
VALUES
  (
    'd1111111-1111-4111-8111-111111111111',
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    NULL,
    'page_view',
    '0123456789abcdef0123456789abcdef',
    'https://news.ycombinator.com',
    'GB'
  ),
  (
    'd2222222-2222-4222-8222-222222222222',
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    'c1111111-1111-4111-8111-111111111111',
    'block_click',
    '0123456789abcdef0123456789abcdef',
    'https://news.ycombinator.com',
    'GB'
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO messages (id, page_id, name, email, body, read)
VALUES
  (
    'e1111111-1111-4111-8111-111111111111',
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    'Charles B.',
    'charles@example.com',
    'Would love to collaborate on the next engine note.',
    false
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO leads (id, block_id, email)
VALUES
  (
    'f1111111-1111-4111-8111-111111111111',
    'c3333333-3333-4333-8333-333333333333',
    'reader@example.com'
  )
ON CONFLICT (id) DO NOTHING;

COMMIT;
