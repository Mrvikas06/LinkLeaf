import { describe, expect, it } from 'vitest';
import { normalizeSocials } from './socials-schema';

describe('socialsSchema', () => {
  it('keeps non-empty valid social URLs and drops blank ones', () => {
    const cleaned = normalizeSocials({
      github: '  https://github.com/ada ',
      x: '',
      email: 'mailto:ada@example.com',
    });

    expect(cleaned).toEqual({
      github: 'https://github.com/ada',
      email: 'mailto:ada@example.com',
    });
  });

  it('rejects javascript URLs in social links', () => {
    expect(() => normalizeSocials({ website: 'javascript:alert(1)' })).toThrow();
  });
});
