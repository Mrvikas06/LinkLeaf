import { z } from 'zod';
import { CORNER_STYLE_IDS } from './corners';
import { TITLE_FONT_IDS } from './fonts';
import { THEME_IDS } from './themes';

export const appearanceSchema = z.object({
  theme: z.enum(THEME_IDS),
  font: z.enum(TITLE_FONT_IDS),
  corner: z.enum(CORNER_STYLE_IDS),
  layout: z.enum(['plain', 'card']),
});

export type AppearanceInput = z.infer<typeof appearanceSchema>;
