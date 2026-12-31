import botanicalThemes from './data/botanical-themes.json';
import editorialThemes from './data/editorial-themes.json';
import nightThemes from './data/night-themes.json';
import type { ThemeDefinition } from './types';

export const THEME_LIST: readonly ThemeDefinition[] = [
  ...(editorialThemes as ThemeDefinition[]),
  ...(botanicalThemes as ThemeDefinition[]),
  ...(nightThemes as ThemeDefinition[]),
];

export const THEME_IDS = THEME_LIST.map((theme) => theme.id) as [string, ...string[]];

/**
 * Resolves a theme ID to its ThemeDefinition, falling back to 'paper-sage'.
 */
export function getThemeById(id: string): ThemeDefinition {
  return THEME_LIST.find((theme) => theme.id === id) ?? THEME_LIST[0]!;
}
