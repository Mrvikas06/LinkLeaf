import { NextResponse } from 'next/server';
import { contactSubmissionSchema } from '@/features/inbox/schema';
import { withServerContext } from '@/lib/db';
import { getClientIp } from '@/lib/rate-limit/ip';
import { checkRateLimit } from '@/lib/rate-limit/memory';

/**
 * POST /api/contact: Validates, rate-limits, and stores a visitor message for a published page.
 */
export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `contact-ip:${ip}`,
    limit: 5,
    windowMs: 10 * 60_000,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Too many messages sent. Please try again in a few minutes.' },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const parsed = contactSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid contact form data' },
      { status: 400 },
    );
  }

  // Silently accept honeypot submissions without persisting spam.
  if (parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  try {
    const inserted = await withServerContext(async (client) => {
      const pageRes = await client.query<{ id: string }>(
        'SELECT id FROM pages WHERE id = $1 AND published = true LIMIT 1',
        [parsed.data.pageId],
      );
      if (!pageRes.rows[0]) {
        return false;
      }

      await client.query(
        `INSERT INTO messages (page_id, name, email, body)
         VALUES ($1, $2, $3, $4)`,
        [parsed.data.pageId, parsed.data.name, parsed.data.email, parsed.data.body],
      );
      return true;
    });

    if (!inserted) {
      return NextResponse.json({ error: 'Page not found or not published' }, { status: 404 });
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Could not send message right now.' }, { status: 500 });
  }
}
