import { NextResponse } from 'next/server';
import { getSessionFromCookies } from '@/lib/auth/session';
import { withUserContext } from '@/lib/db';
import { isPostgresUniqueViolation } from '@/features/auth/claim';
import { onboardingSchema } from '@/features/auth/onboarding-schema';
import { getOnboardingTemplate } from '@/features/auth/templates';

export async function POST(request: Request) {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const parsed = onboardingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid onboarding details' },
      { status: 400 },
    );
  }

  const { username, templateId, name, bio, links } = parsed.data;
  const template = getOnboardingTemplate(templateId);

  try {
    await withUserContext(session.userId, async (client) => {
      await client.query(
        `INSERT INTO profiles (user_id, username, name, bio)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (user_id) DO UPDATE
         SET username = EXCLUDED.username, name = EXCLUDED.name, bio = EXCLUDED.bio`,
        [session.userId, username, name, bio],
      );

      const pageRes = await client.query<{ id: string }>(
        `INSERT INTO pages (profile_id, theme, font, corner, layout, published)
         VALUES ($1, $2, $3, $4, $5, false)
         ON CONFLICT (profile_id) DO UPDATE
         SET theme = EXCLUDED.theme, font = EXCLUDED.font, corner = EXCLUDED.corner, layout = EXCLUDED.layout
         RETURNING id`,
        [session.userId, template.theme, template.font, template.corner, template.layout],
      );

      const pageId = pageRes.rows[0]?.id;
      if (!pageId) {
        throw new Error('Failed to create page');
      }

      if (links.length > 0) {
        await client.query('DELETE FROM blocks WHERE page_id = $1', [pageId]);
        for (let index = 0; index < links.length; index += 1) {
          const link = links[index]!;
          await client.query(
            `INSERT INTO blocks (page_id, type, position, visible, data)
             VALUES ($1, 'link', $2, true, $3::jsonb)`,
            [pageId, index, JSON.stringify({ title: link.title, url: link.url })],
          );
        }
      }
    });

    return NextResponse.json({ username, next: '/editor' }, { status: 201 });
  } catch (error) {
    if (isPostgresUniqueViolation(error)) {
      return NextResponse.json(
        { error: 'That username was just claimed. Please go back and pick another.' },
        { status: 409 },
      );
    }
    return NextResponse.json(
      { error: 'Unable to save onboarding details right now. Please try again.' },
      { status: 500 },
    );
  }
}
