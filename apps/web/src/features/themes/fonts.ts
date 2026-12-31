import type { FontDefinition, TitleFontId } from './types';

export const TITLE_FONTS: readonly FontDefinition[] = [
  {
    id: 'newsreader',
    name: 'Newsreader',
    description: 'Warm editorial serif',
    cssFamily: 'var(--font-newsreader), Georgia, serif',
  },
  {
    id: 'instrument-sans',
    name: 'Instrument Sans',
    description: 'Clean humanist sans',
    cssFamily: 'var(--font-instrument-sans), system-ui, sans-serif',
  },
  {
    id: 'geist-mono',
    name: 'Geist Mono',
    description: 'Crisp technical mono',
    cssFamily: 'var(--font-geist-mono), ui-monospace, monospace',
  },
] as const;

export const TITLE_FONT_IDS = TITLE_FONTS.map((font) => font.id) as [
  TitleFontId,
  ...TitleFontId[],
];

/**
 * Resolves a title font ID to its FontDefinition, defaulting to Newsreader.
 */
export function getFontById(id: string): FontDefinition {
  return TITLE_FONTS.find((font) => font.id === id) ?? TITLE_FONTS[0]!;
}
