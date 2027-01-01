import { createHmac, timingSafeEqual } from 'node:crypto';

export interface DownloadTokenPayload {
  blockId: string;
  fileKey: string;
  email: string;
  exp: number;
}

const DEFAULT_TTL_SECONDS = 24 * 60 * 60;

function getTokenSecret(): string {
  return process.env.AUTH_SECRET ?? 'dev-insecure-download-secret';
}

/**
 * Signs an expiring HMAC-SHA256 token for email-delivered file downloads.
 */
export function signDownloadToken(
  input: Omit<DownloadTokenPayload, 'exp'>,
  ttlSeconds = DEFAULT_TTL_SECONDS,
  nowMs = Date.now(),
): string {
  const payload: DownloadTokenPayload = {
    ...input,
    exp: Math.floor(nowMs / 1000) + ttlSeconds,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = createHmac('sha256', getTokenSecret()).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

/**
 * Verifies a signed download token's signature and expiration timestamp.
 */
export function verifyDownloadToken(
  token: string,
  nowMs = Date.now(),
): DownloadTokenPayload | null {
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;

  const expected = createHmac('sha256', getTokenSecret()).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8'),
    ) as DownloadTokenPayload;
    if (
      typeof decoded.blockId !== 'string' ||
      typeof decoded.fileKey !== 'string' ||
      typeof decoded.email !== 'string' ||
      typeof decoded.exp !== 'number'
    ) {
      return null;
    }
    if (decoded.exp < Math.floor(nowMs / 1000)) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}
