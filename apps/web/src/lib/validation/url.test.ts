import { describe, expect, it } from 'vitest';
import { safeHttpUrlSchema, safeLinkSchema } from './url';

describe('safe URL validation', () => {
  it('allows http, https, and mailto links in safeLinkSchema', () => {
    expect(safeLinkSchema.parse('https://linkleaf.app')).toBe('https://linkleaf.app');
    expect(safeLinkSchema.parse('http://example.com/page')).toBe('http://example.com/page');
    expect(safeLinkSchema.parse('mailto:hello@example.com')).toBe('mailto:hello@example.com');
  });

  it('blocks javascript, data, file, and vbscript XSS/LFI protocols', () => {
    for (const bad of [
      'javascript:alert(1)',
      'JAVASCRIPT:alert(1)',
      'data:text/html,<script>alert(1)</script>',
      'vbscript:msgbox(1)',
      'file:///etc/passwd',
    ]) {
      expect(() => safeLinkSchema.parse(bad)).toThrow();
      expect(() => safeHttpUrlSchema.parse(bad)).toThrow();
    }
  });

  it('blocks mailto in safeHttpUrlSchema', () => {
    expect(() => safeHttpUrlSchema.parse('mailto:hello@example.com')).toThrow();
  });
});
