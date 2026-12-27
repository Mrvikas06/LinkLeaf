import { NextResponse } from 'next/server';
import { sniffFileType } from '@/lib/uploads/sniff';
import { readUploadedFile } from '@/lib/uploads/storage';

export async function GET(_request: Request, context: { params: Promise<{ key: string[] }> }) {
  const { key } = await context.params;
  if (key[0] === 'downloads') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const fileBuffer = await readUploadedFile(key);
  if (!fileBuffer) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const mimeType = sniffFileType(new Uint8Array(fileBuffer)) ?? 'application/octet-stream';
  return new NextResponse(new Uint8Array(fileBuffer), {
    status: 200,
    headers: {
      'Content-Type': mimeType,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
