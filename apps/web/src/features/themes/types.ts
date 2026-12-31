import type { PageLayout } from '@/lib/db';

export interface ThemeColors {
  bg: string;
  surface: string;
  surfaceRaised: string;
  text: string;
  textMuted: string;
  border: string;
  accent: string;
  onAccent: string;
}

export interface ThemeDefinition {
  id: string;
  name: string;
  category: 'editorial' | 'botanical' | 'night';
  mode: 'light' | 'dark';
  colors: ThemeColors;
}

export type TitleFontId = 'newsreader' | 'instrument-sans' | 'geist-mono';

export interface FontDefinition {
  id: TitleFontId;
  name: string;
  description: string;
  cssFamily: string;
}

export interface CornerDefinition {
  id: string;
  name: string;
  buttonRadius: string;
  cardRadius: string;
  inputRadius: string;
}

export interface PageAppearanceConfig {
  theme: string;
  font: string;
  corner: string;
  layout: PageLayout;
}
