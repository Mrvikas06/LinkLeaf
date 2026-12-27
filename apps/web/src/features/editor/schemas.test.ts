import { describe, expect, it } from 'vitest';
import { profileUpdateSchema } from './schemas';

describe('profileUpdateSchema', () => {
  it('accepts valid name, bio, and uploaded avatar URLs', () => {
    const parsed = profileUpdateSchema.parse({
      name: '  Ada Lovelace ',
      bio: 'Mathematician and writer.',
      avatar_url: '/api/uploads/avatars/user-1/avatar.png',
    });

    expect(parsed.name).toBe('Ada Lovelace');
    expect(parsed.avatar_url).toBe('/api/uploads/avatars/user-1/avatar.png');
  });

  it('rejects empty names, long bios, and javascript avatar URLs', () => {
    expect(() => profileUpdateSchema.parse({ name: '  ', bio: '' })).toThrow();
    expect(() => profileUpdateSchema.parse({ name: 'Ada', bio: 'a'.repeat(301) })).toThrow();
    expect(() =>
      profileUpdateSchema.parse({ name: 'Ada', bio: '', avatar_url: 'javascript:alert(1)' }),
    ).toThrow();
  });
});
