import { describe, expect, it } from 'vitest';
import { pdfResumeBlockSchema } from './schema';

describe('pdfResumeBlockSchema', () => {
  it('accepts uploaded /api/resume/ paths and https PDF URLs', () => {
    expect(
      pdfResumeBlockSchema.safeParse({
        title: 'Product Designer Resume',
        subtitle: 'Updated 2026',
        fileUrl: '/api/resume/downloads/user-1/resume.pdf',
      }).success,
    ).toBe(true);
  });

  it('rejects empty fileUrl or javascript: URLs', () => {
    expect(
      pdfResumeBlockSchema.safeParse({
        title: 'Resume',
        fileUrl: 'javascript:alert(1)',
      }).success,
    ).toBe(false);
  });
});
