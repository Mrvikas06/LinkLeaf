'use client';

import { useTheme } from '@/components/theme-provider';
import { Button } from './button';

/**
 * Accessible 44px+ theme switcher button for light and dark modes.
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const nextMode = theme === 'dark' ? 'light' : 'dark';

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextMode} mode`}
    >
      <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
      <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
    </Button>
  );
}
