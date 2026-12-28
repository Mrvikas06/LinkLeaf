import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import type { UploadBucket } from '@/lib/db';

const UPLOADS_ROOT = resolve(process.cwd(), '.data/uploads');
const SAFE_SEGMENT = /^[a-zA-Z0-9._-]+$/;

/**
 * Resolves a safe path inside the local uploads directory, rejecting path traversal.
 */
export function resolveUploadPath(keySegments: string[]): string | null {
  if (keySegments.length < 2 || keySegments.length > 4) return null;
  for (const segment of keySegments) {
    if (!SAFE_SEGMENT.test(segment) || segment === '.' || segment === '..') {
      return null;
    }
  }
  const fullPath = resolve(UPLOADS_ROOT, ...keySegments);
  if (!fullPath.startsWith(`${UPLOADS_ROOT}${sep}`)) {
    return null;
  }
  return fullPath;
}

/**
 * Saves an uploaded file buffer to local storage and returns its storage key.
 */
export async function saveUploadedFile(params: {
  bucket: UploadBucket;
  userId: string;
  extension: string;
  bytes: Uint8Array;
}): Promise<string> {
  const filename = `${randomUUID()}.${params.extension}`;
  const dir = join(UPLOADS_ROOT, params.bucket, params.userId);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, filename), params.bytes);
  return `${params.bucket}/${params.userId}/${filename}`;
}

/**
 * Reads an uploaded file buffer from local storage if the key is safe and exists.
 */
export async function readUploadedFile(keySegments: string[]): Promise<Buffer | null> {
  const path = resolveUploadPath(keySegments);
  if (!path) return null;
  try {
    return await readFile(/*turbopackIgnore: true*/ path);
  } catch {
    return null;
  }
}
