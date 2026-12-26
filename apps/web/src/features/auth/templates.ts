import type { PageLayout } from '@/lib/db';

export interface OnboardingTemplate {
  id: 'creator' | 'writer' | 'developer';
  name: string;
  description: string;
  theme: string;
  font: 'newsreader' | 'instrument-sans' | 'geist-mono';
  corner: string;
  layout: PageLayout;
}

export const ONBOARDING_TEMPLATES: readonly OnboardingTemplate[] = [
  {
    id: 'creator',
    name: 'Creator Studio',
    description: 'Warm paper cards with serif headings and rounded corners.',
    theme: 'paper-sage',
    font: 'newsreader',
    corner: 'rounded-lg',
    layout: 'card',
  },
  {
    id: 'writer',
    name: 'Editorial Notes',
    description: 'Minimal plain layout focused on essays and newsletters.',
    theme: 'warm-linen',
    font: 'newsreader',
    corner: 'rounded-sm',
    layout: 'plain',
  },
  {
    id: 'developer',
    name: 'Builder Log',
    description: 'Crisp monospace accents for open-source projects and demos.',
    theme: 'ink-forest',
    font: 'geist-mono',
    corner: 'rounded-md',
    layout: 'card',
  },
] as const;

/**
 * Looks up a starter template by id, defaulting to the first template.
 */
export function getOnboardingTemplate(id: string): OnboardingTemplate {
  return ONBOARDING_TEMPLATES.find((t) => t.id === id) ?? ONBOARDING_TEMPLATES[0]!;
}
