import { describe, expect, it } from 'vitest';
import { getPublicPageTag } from './cache';

describe('getPublicPageTag', () => {
  it('normalizes whitespace and casing for cache tags', () => {
    expect(getPublicPageTag('Maya')).toBe('public-page:maya');
    expect(getPublicPageTag('  Alex_Dev  ')).toBe('public-page:alex_dev');
  });
});
