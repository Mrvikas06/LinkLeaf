'use client';

import * as React from 'react';
import type { SignupDesignParams } from '../design-choice';

export const SAVED_SIGNUP_DESIGN_KEY = 'linkleaf-pending-design';

/**
 * Persists playground design and username choices into sessionStorage during signup.
 */
export function DesignChoiceSaver({ choice }: { choice: SignupDesignParams }) {
  React.useEffect(() => {
    const hasAny =
      Boolean(choice.username) ||
      Boolean(choice.theme) ||
      Boolean(choice.font) ||
      Boolean(choice.corner) ||
      Boolean(choice.layout);
    if (!hasAny) return;
    try {
      window.sessionStorage.setItem(SAVED_SIGNUP_DESIGN_KEY, JSON.stringify(choice));
    } catch {
      // Ignore storage quota/privacy mode errors.
    }
  }, [choice]);

  return null;
}
