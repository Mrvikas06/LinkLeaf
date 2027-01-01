import { NextResponse } from 'next/server';
import { isBotUserAgent } from '@/features/analytics/bot';
import { computeVisitorHash } from '@/features/analytics/hash';
import { extractCountryCode, normalizeReferrer } from '@/features/analytics/referrer';
import { trackEventSchema } from '@/features/analytics/schema';
import { withServerContext } from '@/lib/db';
import { getClientIp } from '@/lib/rate-limit/ip';
import { checkRateLimit } from '@/lib/rate-limit/memory';

/**
 * POST /api/track: Privacy-first view/click ingestion with bot filtering and daily salted hashing.
 */
export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `track-ip:${ip}`,
    limit: 120,
    windowMs: 60_000,
  });
  if (!rate.allowed) {
    return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });
  }

  const userAgent = request.headers.get('user-agent') ?? '';
  if (isBotUserAgent(userAgent)) {
    return NextResponse.json({ ok: true, filtered: true }, { status: 202 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const parsed = trackEventSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid tracking payload' },
      { status: 400 },
    );
  }

  const ownHost = new URL(request.url).hostname;
  const referrer = normalizeReferrer(parsed.data.referrer, ownHost);
  const country = extractCountryCode(request.headers);
  const visitorHash = computeVisitorHash({ ip, userAgent });

  try {
    await withServerContext(async (client) => {
      const pageRes = await client.query<{ id: string }>(
        'SELECT id FROM pages WHERE id = $1 AND published = true LIMIT 1',
        [parsed.data.pageId],
      );
      if (!pageRes.rows[0]) {
        return;
      }

      await client.query(
        `INSERT INTO events (page_id, block_id, type, visitor_hash, referrer, country)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          parsed.data.pageId,
          parsed.data.type === 'block_click' ? (parsed.data.blockId ?? null) : null,
          parsed.data.type,
          visitorHash,
          referrer,
          country,
        ],
      );
    });

    return NextResponse.json({ ok: true }, { status: 202 });
  } catch {
    return NextResponse.json({ error: 'Could not record event' }, { status: 500 });
  }
}
