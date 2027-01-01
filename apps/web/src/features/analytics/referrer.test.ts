import { describe, expect, it } from 'vitest';
import { extractCountryCode, normalizeReferrer } from './referrer';

describe('normalizeReferrer', () => {
  it('strips paths/queries and normalizes www prefix', () => {
    expect(normalizeReferrer('https://www.github.com/org/repo?ref=123')).toBe('github.com');
    expect(normalizeReferrer('https://linkleaf.org/maya', 'linkleaf.org')).toBeNull();
    expect(normalizeReferrer('javascript:alert(1)')).toBeNull();
  });
});

describe('extractCountryCode', () => {
  it('extracts 2-letter ISO code from proxy headers and ignores unknown values', () => {
    expect(extractCountryCode(new Headers({ 'x-vercel-ip-country': 'in' }))).toBe('IN');
    expect(extractCountryCode(new Headers({ 'cf-ipcountry': 'XX' }))).toBeNull();
    expect(extractCountryCode(new Headers({ 'cf-ipcountry': 'USA' }))).toBeNull();
  });
});
