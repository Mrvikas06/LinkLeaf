'use client';

import * as React from 'react';
import type { SaveStatus } from '@/features/editor/types';

/**
 * Debounces an async save callback whenever value changes after initial mount.
 */
export function useAutosave<T>(
  value: T,
  onSave: (val: T) => Promise<boolean>,
  delayMs = 800,
): { status: SaveStatus; error: string | null } {
  const [status, setStatus] = React.useState<SaveStatus>('idle');
  const [error, setError] = React.useState<string | null>(null);
  const isFirstRender = React.useRef(true);
  const onSaveRef = React.useRef(onSave);

  React.useEffect(() => {
    onSaveRef.current = onSave;
  }, [onSave]);

  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    setStatus('saving');
    setError(null);

    const timer = setTimeout(async () => {
      try {
        const ok = await onSaveRef.current(value);
        if (ok) {
          setStatus('saved');
        } else {
          setStatus('error');
          setError('Could not save draft. Fix validation errors or retry.');
        }
      } catch {
        setStatus('error');
        setError('Network error while autosaving.');
      }
    }, delayMs);

    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return { status, error };
}
