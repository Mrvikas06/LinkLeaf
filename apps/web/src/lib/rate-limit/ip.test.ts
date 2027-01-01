import { describe, expect, it } from 'vitest';
import { getClientIp } from './ip';

describe('getClientIp', () => {
  it('prefers the first x-forwarded-for IP and falls back to x-real-ip', () => {
    const req1 = new Request('https://example.com', {
      headers: { 'x-forwarded-for': '203.0.113.1, 10.0.0.1' },
    });
    expect(getClientIp(req1)).toBe('203.0.113.1');

    const req2 = new Request('https://example.com', {
      headers: { 'x-real-ip': '198.51.100.4' },
    });
    expect(getClientIp(req2)).toBe('198.51.100.4');
  });
});
