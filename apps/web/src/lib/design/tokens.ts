export interface ColorPalette {
  bg: string;
  surface: string;
  surfaceRaised: string;
  text: string;
  textMuted: string;
  border: string;
  accent: string;
  onAccent: string;
  error: string;
  success: string;
}

export const LIGHT_PALETTE: ColorPalette = {
  bg: '#F7F1E3',
  surface: '#FDF9EE',
  surfaceRaised: '#F4F0E6',
  text: '#242320',
  textMuted: '#4B463F',
  border: '#C2B8A2',
  accent: '#2F6B4F',
  onAccent: '#FFFFFF',
  error: '#B3261E',
  success: '#1E6B3A',
};

export const DARK_PALETTE: ColorPalette = {
  bg: '#130D0C',
  surface: '#211C1B',
  surfaceRaised: '#2D2827',
  text: '#FCF8F6',
  textMuted: '#A39F9D',
  border: '#393433',
  accent: '#6FBF98',
  onAccent: '#0B0B0C',
  error: '#FF8A80',
  success: '#7BD88F',
};

export const DESIGN_TOKENS = {
  light: LIGHT_PALETTE,
  dark: DARK_PALETTE,
  spacing: [4, 8, 12, 16, 20, 24, 32, 40, 64] as const,
  radius: {
    input: '10px',
    button: '12px',
    card: '20px',
    pill: '9999px',
  },
  containerMaxWidth: '1152px',
} as const;
