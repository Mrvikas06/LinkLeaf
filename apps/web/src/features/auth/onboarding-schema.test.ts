import { describe, expect, it } from 'vitest';
import { onboardingSchema } from './onboarding-schema';

describe('onboardingSchema', () => {
  it('validates a complete onboarding payload', () => {
    const parsed = onboardingSchema.parse({
      username: 'Ada-Lovelace',
      templateId: 'creator',
      name: 'Ada Lovelace',
      bio: 'Mathematician and writer.',
      links: [{ title: 'Notes', url: 'https://example.com/notes' }],
    });

    expect(parsed.username).toBe('ada-lovelace');
    expect(parsed.links).toHaveLength(1);
  });

  it('rejects unsafe javascript URLs and reserved usernames', () => {
    expect(() =>
      onboardingSchema.parse({
        username: 'editor',
        templateId: 'creator',
        name: 'Ada',
        links: [],
      }),
    ).toThrow();

    expect(() =>
      onboardingSchema.parse({
        username: 'ada-lovelace',
        templateId: 'creator',
        name: 'Ada',
        links: [{ title: 'Bad', url: 'javascript:alert(1)' }],
      }),
    ).toThrow();
  });
});
