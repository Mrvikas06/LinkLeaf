import { describe, expect, it } from 'vitest';
import { computeVisitorHash } from './hash';

describe('computeVisitorHash', () => {
  it('returns the same 64-char hash for the same visitor on the same UTC day', () => {
    const a = computeVisitorHash({
      ip: '203.0.113.10',
      userAgent: 'TestBrowser/1.0',
      date: new Date('2026-12-01T08:00:00.000Z'),
      secret: 'secret-key',
    });
    const b = computeVisitorHash({
      ip: '203.0.113.10',
      userAgent: 'TestBrowser/1.0',
      date: new Date('2026-12-01T22:00:00.000Z'),
      secret: 'secret-key',
    });

    expect(a).toHaveLength(64);
    expect(a).toBe(b);
  });

  it('rotates the hash across UTC days and differs across visitors', () => {
    const day1 = computeVisitorHash({
      ip: '203.0.113.10',
      userAgent: 'TestBrowser/1.0',
      date: new Date('2026-12-01T12:00:00.000Z'),
      secret: 'secret-key',
    });
    const day2 = computeVisitorHash({
      ip: '203.0.113.10',
      userAgent: 'TestBrowser/1.0',
      date: new Date('2026-12-02T12:00:00.000Z'),
      secret: 'secret-key',
    });
    const otherVisitor = computeVisitorHash({
      ip: '198.51.100.5',
      userAgent: 'TestBrowser/1.0',
      date: new Date('2026-12-01T12:00:00.000Z'),
      secret: 'secret-key',
    });

    expect(day1).not.toBe(day2);
    expect(day1).not.toBe(otherVisitor);
  });
});
