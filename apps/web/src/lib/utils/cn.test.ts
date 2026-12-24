import { describe, expect, it } from 'vitest';
import { cn } from './cn';

describe('cn', () => {
  it('joins truthy class names and ignores falsy values', () => {
    expect(cn('px-4', false, null, undefined, 'py-2', 0)).toBe('px-4 py-2 0');
    expect(cn('btn', true && 'btn-primary', false && 'hidden')).toBe('btn btn-primary');
  });
});
