import { NextResponse } from 'next/server';
import { getSessionFromCookies } from '@/lib/auth/session';
import { withUserContext } from '@/lib/db';
import { validateDownloadUpload } from '@/lib/uploads/download';
import { saveUploadedFile } from '@/lib/uploads/storage';

/**
 * Validates and stores a private downloadable file (PDF <= 5 MB or image <= 2 MB).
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
    return NextResponse.json({ error: 'Select a file to upload' }, { status: 400 });
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const validation = validateDownloadUpload(bytes);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  try {
    const fileKey = await saveUploadedFile({
      bucket: 'downloads',
      userId: session.userId,
      extension: validation.extension,
      bytes,
    });

    await withUserContext(session.userId, async (client) => {
      await client.query(
        `INSERT INTO uploads (user_id, bucket, file_key, mime_type, size_bytes)
         VALUES ($1, 'downloads', $2, $3, $4)`,
        [session.userId, fileKey, validation.mimeType, bytes.byteLength],
      );
    });

    return NextResponse.json(
      { fileKey, fileName: file.name.slice(0, 120) || `download.${validation.extension}` },
      { status: 201 },
    );
  } catch {
    return NextResponse.json({ error: 'Could not save download file right now.' }, { status: 500 });
  }
}
