import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useAutosave } from './use-autosave';

describe('useAutosave', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('debounces saves after updates and skips initial mount', async () => {
    const onSave = vi.fn().mockResolvedValue(true);
    const { result, rerender } = renderHook(({ value }) => useAutosave(value, onSave, 500), {
      initialProps: { value: { name: 'Ada' } },
    });

    expect(result.current.status).toBe('idle');
    expect(onSave).not.toHaveBeenCalled();

    rerender({ value: { name: 'Ada L.' } });
    expect(result.current.status).toBe('saving');

    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });

    expect(onSave).toHaveBeenCalledTimes(1);
    expect(result.current.status).toBe('saved');
  });
});
