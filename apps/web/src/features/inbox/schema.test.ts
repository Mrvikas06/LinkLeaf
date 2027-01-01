import { describe, expect, it } from 'vitest';
import { contactSubmissionSchema } from './schema';

describe('contactSubmissionSchema', () => {
  it('accepts valid contact form payloads', () => {
    expect(
      contactSubmissionSchema.safeParse({
        pageId: '11111111-1111-4111-8111-111111111111',
        name: 'Samira',
        email: 'samira@example.com',
        body: 'Would love to collaborate on a zine.',
      }).success,
    ).toBe(true);
  });

  it('rejects invalid email or empty body', () => {
    expect(
      contactSubmissionSchema.safeParse({
        pageId: '11111111-1111-4111-8111-111111111111',
        name: 'Samira',
        email: 'not-an-email',
        body: 'Hello',
      }).success,
    ).toBe(false);

    expect(
      contactSubmissionSchema.safeParse({
        pageId: '11111111-1111-4111-8111-111111111111',
        name: 'Samira',
        email: 'samira@example.com',
        body: '   ',
      }).success,
    ).toBe(false);
  });
});
