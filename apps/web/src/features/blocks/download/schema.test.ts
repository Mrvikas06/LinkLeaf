import { describe, expect, it } from 'vitest';
import { downloadBlockSchema } from './schema';

describe('downloadBlockSchema', () => {
  it('accepts valid download block data with private downloads key', () => {
    expect(
      downloadBlockSchema.safeParse({
        title: 'Free Figma Kit',
        description: 'Sent straight to your inbox.',
        buttonLabel: 'Send download',
        fileKey: 'downloads/u1/kit.pdf',
        fileName: 'kit.pdf',
      }).success,
    ).toBe(true);
  });

  it('rejects non-downloads keys', () => {
    expect(
      downloadBlockSchema.safeParse({
        title: 'Bad',
        fileKey: '../secret.txt',
      }).success,
    ).toBe(false);
  });
});
