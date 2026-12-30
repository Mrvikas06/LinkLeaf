import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getSessionFromCookies } from '@/lib/auth/session';
import { checkRateLimit } from '@/lib/rate-limit/memory';
import { unfurlUrl } from '@/lib/unfurl/fetch';
import { safeHttpUrlSchema } from '@/lib/validation';

const unfurlRequestSchema = z.object({
  url: safeHttpUrlSchema,
});

/**
 * Authenticates, rate-limits, and safely unfurls OpenGraph metadata for a public HTTP(S) URL.
 */
export async function POST(request: Request) {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  const rate = checkRateLimit({
    key: `unfurl:${session.userId}`,
    limit: 20,
    windowMs: 60_000,
  });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Too many link fetch requests. Try again in a minute.' },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const parsed = unfurlRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid URL' },
      { status: 400 },
    );
  }

  try {
    const metadata = await unfurlUrl(parsed.data.url);
    return NextResponse.json(metadata);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not fetch link details.';
    return NextResponse.json({ error: message }, { status: 422 });
  }
}
