import { describe, expect, it } from 'vitest';
import { signDownloadToken, verifyDownloadToken } from './download-token';

describe('download-token', () => {
  it('signs and verifies valid tokens before expiration', () => {
    const now = 1_700_000_000_000;
    const token = signDownloadToken(
      {
        blockId: 'block-1',
        fileKey: 'downloads/u1/guide.pdf',
        email: 'reader@example.com',
      },
      3600,
      now,
    );

    const verified = verifyDownloadToken(token, now + 1000);
    expect(verified).toMatchObject({
      blockId: 'block-1',
      fileKey: 'downloads/u1/guide.pdf',
      email: 'reader@example.com',
    });
  });

  it('rejects expired or tampered tokens', () => {
    const now = 1_700_000_000_000;
    const token = signDownloadToken(
      {
        blockId: 'block-1',
        fileKey: 'downloads/u1/guide.pdf',
        email: 'reader@example.com',
      },
      60,
      now,
    );

    expect(verifyDownloadToken(token, now + 120_000)).toBeNull();
    expect(verifyDownloadToken(`${token}tamper`, now)).toBeNull();
  });
});
