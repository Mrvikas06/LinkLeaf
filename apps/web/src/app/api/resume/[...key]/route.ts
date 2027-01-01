import { NextResponse } from 'next/server';
import { getSessionFromCookies } from '@/lib/auth/session';
import { withServerContext } from '@/lib/db';
import { sniffFileType } from '@/lib/uploads/sniff';
import { readUploadedFile } from '@/lib/uploads/storage';

/**
 * Serves uploaded PDF resumes inline when referenced by a published pdf_resume block or owner.
 */
export async function GET(_request: Request, context: { params: Promise<{ key: string[] }> }) {
  const { key } = await context.params;
  if (key[0] !== 'downloads') {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const fileKey = key.join('/');
  const resumeUrl = `/api/resume/${fileKey}`;
  const session = await getSessionFromCookies();

  const authorized = await withServerContext(async (client) => {
    if (session?.userId) {
      const ownerRes = await client.query<{ id: string }>(
        'SELECT id FROM uploads WHERE file_key = $1 AND user_id = $2 LIMIT 1',
        [fileKey, session.userId],
      );
      if (ownerRes.rows[0]) return true;
    }

    const blockRes = await client.query<{ id: string }>(
      `SELECT b.id
       FROM blocks b
       JOIN pages p ON p.id = b.page_id
       WHERE b.type = 'pdf_resume'
         AND b.visible = true
         AND p.published = true
         AND b.data->>'fileUrl' = $1
       LIMIT 1`,
      [resumeUrl],
    );
    return Boolean(blockRes.rows[0]);
  });

  if (!authorized) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const fileBuffer = await readUploadedFile(key);
  if (!fileBuffer) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const mimeType = sniffFileType(new Uint8Array(fileBuffer));
  if (mimeType !== 'application/pdf') {
    return NextResponse.json({ error: 'Invalid PDF file' }, { status: 400 });
  }

  return new NextResponse(new Uint8Array(fileBuffer), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename="resume.pdf"',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
