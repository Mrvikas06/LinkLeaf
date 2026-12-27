import { describe, expect, it } from 'vitest';
import { linkBlockSchema } from './schema';

describe('linkBlockSchema', () => {
  it('validates title, safe URL, and optional subtitle', () => {
    const parsed = linkBlockSchema.parse({
      title: '  My Essays ',
      url: 'https://example.com/essays',
      subtitle: 'Weekly notes',
    });

    expect(parsed).toEqual({
      title: 'My Essays',
      url: 'https://example.com/essays',
      subtitle: 'Weekly notes',
    });
  });

  it('rejects empty titles and javascript URLs', () => {
    expect(() => linkBlockSchema.parse({ title: '', url: 'https://example.com' })).toThrow();
    expect(() => linkBlockSchema.parse({ title: 'Bad', url: 'javascript:alert(1)' })).toThrow();
  });
});
