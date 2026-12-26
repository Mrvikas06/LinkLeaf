import { describe, expect, it, vi } from 'vitest';
import { checkUsernameAvailability, claimUsername } from './claim';

describe('race-safe username claim', () => {
  it('claims an available normalized username', async () => {
    const query = vi.fn().mockResolvedValue({ rows: [] });
    const result = await claimUsername({ query }, 'user-1', '  Ada-Lovelace ');

    expect(result).toEqual({ ok: true, username: 'ada-lovelace' });
    expect(query).toHaveBeenCalledTimes(1);
  });

  it('handles concurrent race conditions cleanly when Postgres raises 23505', async () => {
    const query = vi.fn().mockRejectedValue({ code: '23505' });
    const result = await claimUsername({ query }, 'user-2', 'ada-lovelace');

    expect(result).toEqual({
      ok: false,
      reason: 'taken',
      message: 'That username was just claimed. Please choose another.',
    });
  });

  it('reports unavailable when username already exists', async () => {
    const query = vi.fn().mockResolvedValue({ rows: [{ '?column?': 1 }] });
    const status = await checkUsernameAvailability({ query }, 'ada-lovelace');

    expect(status).toEqual({
      available: false,
      username: 'ada-lovelace',
      reason: 'This username is already taken',
    });
  });
});
