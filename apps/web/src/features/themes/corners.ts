import type { CornerDefinition } from './types';

export const CORNER_STYLES: readonly CornerDefinition[] = [
  { id: 'sharp', name: 'Sharp', buttonRadius: '0px', cardRadius: '0px', inputRadius: '0px' },
  { id: 'hairline', name: 'Hairline', buttonRadius: '2px', cardRadius: '4px', inputRadius: '2px' },
  { id: 'subtle', name: 'Subtle', buttonRadius: '4px', cardRadius: '8px', inputRadius: '4px' },
  { id: 'crisp', name: 'Crisp', buttonRadius: '6px', cardRadius: '10px', inputRadius: '6px' },
  { id: 'notebook', name: 'Notebook', buttonRadius: '8px', cardRadius: '12px', inputRadius: '8px' },
  { id: 'soft', name: 'Soft', buttonRadius: '10px', cardRadius: '16px', inputRadius: '8px' },
  {
    id: 'rounded-lg',
    name: 'Editorial',
    buttonRadius: '12px',
    cardRadius: '20px',
    inputRadius: '10px',
  },
  {
    id: 'postcard',
    name: 'Postcard',
    buttonRadius: '14px',
    cardRadius: '18px',
    inputRadius: '10px',
  },
  { id: 'folio', name: 'Folio', buttonRadius: '16px', cardRadius: '22px', inputRadius: '12px' },
  { id: 'pebble', name: 'Pebble', buttonRadius: '18px', cardRadius: '24px', inputRadius: '14px' },
  { id: 'pillow', name: 'Pillow', buttonRadius: '20px', cardRadius: '26px', inputRadius: '16px' },
  { id: 'poster', name: 'Poster', buttonRadius: '22px', cardRadius: '28px', inputRadius: '12px' },
  { id: 'capsule', name: 'Capsule', buttonRadius: '24px', cardRadius: '24px', inputRadius: '18px' },
  { id: 'pill', name: 'Pill', buttonRadius: '9999px', cardRadius: '24px', inputRadius: '9999px' },
  { id: 'ticket', name: 'Ticket', buttonRadius: '9999px', cardRadius: '12px', inputRadius: '10px' },
  { id: 'stamp', name: 'Stamp', buttonRadius: '4px', cardRadius: '20px', inputRadius: '4px' },
  { id: 'brick', name: 'Brick', buttonRadius: '6px', cardRadius: '0px', inputRadius: '6px' },
  { id: 'framed', name: 'Framed', buttonRadius: '0px', cardRadius: '16px', inputRadius: '0px' },
  { id: 'minimal', name: 'Minimal', buttonRadius: '12px', cardRadius: '8px', inputRadius: '8px' },
  {
    id: 'atelier',
    name: 'Atelier',
    buttonRadius: '9999px',
    cardRadius: '20px',
    inputRadius: '12px',
  },
] as const;

export const CORNER_STYLE_IDS = CORNER_STYLES.map((corner) => corner.id) as [string, ...string[]];

/**
 * Resolves a corner style ID to its CornerDefinition, defaulting to Editorial ('rounded-lg').
 */
export function getCornerById(id: string): CornerDefinition {
  return CORNER_STYLES.find((corner) => corner.id === id) ?? CORNER_STYLES[6]!;
}
