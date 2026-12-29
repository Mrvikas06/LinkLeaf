import { NextResponse } from 'next/server';
import { getSessionFromCookies } from '@/lib/auth/session';
import { withUserContext } from '@/lib/db';
import { validateImageUpload } from '@/lib/uploads/sniff';
import { saveUploadedFile } from '@/lib/uploads/storage';

/**
 * Validates and stores a custom favicon image (<= 2 MB) for the authenticated user's page.
 */
export async function POST(request: Request) {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Expected multipart form data' }, { status: 400 });
  }

  const file = formData.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'Select an image file to upload' }, { status: 400 });
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const validation = validateImageUpload(bytes);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  try {
    const fileKey = await saveUploadedFile({
      bucket: 'media',
      userId: session.userId,
      extension: validation.extension,
      bytes,
    });

    const faviconUrl = `/api/uploads/${fileKey}`;

    await withUserContext(session.userId, async (client) => {
      await client.query(
        `INSERT INTO uploads (user_id, bucket, file_key, mime_type, size_bytes)
         VALUES ($1, 'media', $2, $3, $4)`,
        [session.userId, fileKey, validation.mimeType, bytes.byteLength],
      );
      await client.query('UPDATE pages SET favicon_url = $2 WHERE profile_id = $1', [
        session.userId,
        faviconUrl,
      ]);
    });

    return NextResponse.json({ faviconUrl }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Could not save favicon right now.' }, { status: 500 });
  }
}
