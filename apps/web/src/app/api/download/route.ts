import { NextResponse } from 'next/server';
import { z } from 'zod';
import { withServerContext } from '@/lib/db';
import { signDownloadToken, verifyDownloadToken } from '@/lib/email/download-token';
import { sendDownloadEmail } from '@/lib/email/resend';
import { getClientIp } from '@/lib/rate-limit/ip';
import { checkRateLimit } from '@/lib/rate-limit/memory';
import { sniffFileType } from '@/lib/uploads/sniff';
import { readUploadedFile } from '@/lib/uploads/storage';

const requestDownloadSchema = z.object({
  blockId: z.string().uuid('Invalid block ID'),
  email: z.string().trim().email('Enter a valid email address').max(254),
});

function getOrigin(request: Request): string {
  const configured = process.env.NEXT_PUBLIC_APP_URL ?? process.env.APP_URL;
  if (configured && configured.trim().length > 0) {
    return configured.replace(/\/+$/, '');
  }
  return new URL(request.url).origin;
}

/**
 * POST /api/download: Records lead, signs expiring token, and emails download link via Resend.
 */
export async function POST(request: Request) {
  const ip = getClientIp(request);
  const ipRate = checkRateLimit({ key: `download-ip:${ip}`, limit: 10, windowMs: 10 * 60_000 });
  if (!ipRate.allowed) {
    return NextResponse.json(
      { error: 'Too many download requests. Please wait a few minutes.' },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const parsed = requestDownloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid download request' },
      { status: 400 },
    );
  }

  const { blockId, email } = parsed.data;
  const emailRate = checkRateLimit({
    key: `download-email:${blockId}:${email.toLowerCase()}`,
    limit: 3,
    windowMs: 60 * 60_000,
  });
  if (!emailRate.allowed) {
    return NextResponse.json(
      { error: 'A download link was already sent to this email recently.' },
      { status: 429 },
    );
  }

  const blockRecord = await withServerContext(async (client) => {
    const res = await client.query<{
      id: string;
      data: Record<string, unknown>;
      creator_name: string;
      username: string;
    }>(
      `SELECT b.id, b.data, pr.name AS creator_name, pr.username
       FROM blocks b
       JOIN pages pg ON pg.id = b.page_id
       JOIN profiles pr ON pr.user_id = pg.profile_id
       WHERE b.id = $1
         AND b.type = 'download'
         AND b.visible = true
         AND pg.published = true
       LIMIT 1`,
      [blockId],
    );
    return res.rows[0] ?? null;
  });

  if (!blockRecord) {
    return NextResponse.json({ error: 'Download not found' }, { status: 404 });
  }

  const fileKey = String(blockRecord.data.fileKey ?? '').trim();
  const title = String(blockRecord.data.title ?? 'Free download').trim();
  if (!fileKey.startsWith('downloads/')) {
    return NextResponse.json({ error: 'Download file is unavailable' }, { status: 404 });
  }

  const token = signDownloadToken({ blockId, fileKey, email: email.toLowerCase() });
  const downloadUrl = `${getOrigin(request)}/api/download?token=${encodeURIComponent(token)}`;

  try {
    await sendDownloadEmail({
      to: email,
      title,
      downloadUrl,
      creatorName: blockRecord.creator_name || `@${blockRecord.username}`,
    });

    await withServerContext(async (client) => {
      await client.query(
        `INSERT INTO leads (block_id, email, sent_at)
         VALUES ($1, $2, now())`,
        [blockId, email.toLowerCase()],
      );
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Could not send download email.' }, { status: 500 });
  }
}

/**
 * GET /api/download?token=...: Verifies expiring token and streams private file attachment.
 */
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get('token') ?? '';
  const payload = verifyDownloadToken(token);
  if (!payload || !payload.fileKey.startsWith('downloads/')) {
    return NextResponse.json({ error: 'Download link is invalid or expired.' }, { status: 403 });
  }

  const segments = payload.fileKey.split('/');
  const fileBuffer = await readUploadedFile(segments);
  if (!fileBuffer) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 });
  }

  const mimeType = sniffFileType(new Uint8Array(fileBuffer)) ?? 'application/octet-stream';
  const fileName = segments[segments.length - 1] ?? 'download';

  return new NextResponse(new Uint8Array(fileBuffer), {
    status: 200,
    headers: {
      'Content-Type': mimeType,
      'Content-Disposition': `attachment; filename="${fileName.replace(/[^a-zA-Z0-9._-]/g, '_')}"`,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'private, no-store',
    },
  });
}
