import type { EditorBlock, EditorPageSettings, EditorProfile } from '@/features/editor/types';

export interface PersonaExample {
  id: string;
  role: string;
  profile: EditorProfile;
  page: EditorPageSettings;
  blocks: EditorBlock[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PERSONA_EXAMPLES: readonly PersonaExample[] = [
  {
    id: 'nadia',
    role: 'Ceramicist & Studio Owner',
    profile: {
      user_id: 'persona-nadia',
      username: 'nadia-clay',
      name: 'Nadia Okafor',
      bio: 'Wheel-thrown stoneware made in small kiln batches.',
      avatar_url: null,
      socials: {
        instagram: 'https://instagram.com/example',
        website: 'https://example.com/studio',
      },
    },
    page: {
      id: 'page-nadia',
      theme: 'terracotta-sun',
      font: 'newsreader',
      corner: 'rounded-lg',
      layout: 'card',
      published: true,
    },
    blocks: [
      {
        id: 'n1',
        type: 'link',
        position: 0,
        visible: true,
        data: {
          title: 'Autumn kiln release',
          subtitle: 'Shop stoneware bowls',
          url: 'https://example.com/shop',
        },
      },
      {
        id: 'n2',
        type: 'offer',
        position: 1,
        visible: true,
        data: {
          title: 'Studio workshop',
          description: 'Weekend wheel-throwing seat.',
          badge: '2 SEATS',
          code: 'CLAY10',
          ctaLabel: 'Reserve',
          url: 'https://example.com/workshop',
        },
      },
    ],
  },
  {
    id: 'tomasz',
    role: 'Composer & Sound Designer',
    profile: {
      user_id: 'persona-tomasz',
      username: 'tomasz-sound',
      name: 'Tomasz Nowak',
      bio: 'Original scores for indie games and short films.',
      avatar_url: null,
      socials: {
        youtube: 'https://youtube.com/@example',
        github: 'https://github.com/example',
      },
    },
    page: {
      id: 'page-tomasz',
      theme: 'nocturne-sage',
      font: 'geist-mono',
      corner: 'sharp',
      layout: 'plain',
      published: true,
    },
    blocks: [
      {
        id: 't1',
        type: 'link',
        position: 0,
        visible: true,
        data: {
          title: 'Listen to reel 2027',
          subtitle: 'Ambient & synth cues',
          url: 'https://example.com/reel',
        },
      },
      {
        id: 't2',
        type: 'link',
        position: 1,
        visible: true,
        data: {
          title: 'Commission inquiry',
          subtitle: 'Booking Q2 projects',
          url: 'mailto:hello@example.com',
        },
      },
    ],
  },
  {
    id: 'hana',
    role: 'Writer & Essayist',
    profile: {
      user_id: 'persona-hana',
      username: 'hana-notes',
      name: 'Hana Sato',
      bio: 'Weekly essays on quiet software, books, and print craft.',
      avatar_url: null,
      socials: {
        website: 'https://example.com/essays',
      },
    },
    page: {
      id: 'page-hana',
      theme: 'coastal-mist',
      font: 'instrument-sans',
      corner: 'pill',
      layout: 'card',
      published: true,
    },
    blocks: [
      {
        id: 'h1',
        type: 'link',
        position: 0,
        visible: true,
        data: {
          title: 'Read the latest issue',
          subtitle: 'Issue 42 — Designing slowly',
          url: 'https://example.com/issue-42',
        },
      },
      {
        id: 'h2',
        type: 'link',
        position: 1,
        visible: true,
        data: {
          title: 'Print zine archive',
          subtitle: 'Shipped worldwide',
          url: 'https://example.com/zines',
        },
      },
    ],
  },
];

export const PLAYGROUND_THEME_IDS = [
  'paper-sage',
  'warm-clay',
  'coastal-mist',
  'olive-grove',
  'plum-ivory',
  'nocturne-sage',
  'midnight-ink',
  'obsidian-amber',
] as const;

export const PLAYGROUND_CORNER_IDS = ['sharp', 'soft', 'rounded-lg', 'ticket', 'pill'] as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'Is Linkleaf really free?',
    answer:
      'Yes. Linkleaf is open-source under the MIT license with no paid tiers, paywalls, or locked customization features.',
  },
  {
    question: 'How does Linkleaf handle visitor analytics and privacy?',
    answer:
      'Linkleaf uses zero cookies and never stores raw IP addresses. Views and clicks are counted with a daily UTC-rotating salted hash, and known bots are filtered out automatically.',
  },
  {
    question: 'Can I customize how my page looks?',
    answer:
      'Every page includes 30 WCAG AA verified themes, 3 title fonts (Newsreader, Instrument Sans, Geist Mono), 20 corner styles, and plain or card layouts with live preview before saving.',
  },
  {
    question: 'What kinds of content blocks are supported?',
    answer:
      'You can add standard links, visual cards with URL unfurling, YouTube/Vimeo videos, Spotify/SoundCloud players, images, offer cards, inline PDF resumes, email-delivered downloads, and a contact form.',
  },
  {
    question: 'Can I self-host Linkleaf?',
    answer:
      'Yes. The repository includes a Docker Compose setup for PostgreSQL 16, numbered SQL migrations with Row Level Security, and a documented .env.example file.',
  },
  {
    question: 'Do draft edits break my live page?',
    answer:
      'No. Your editor autosaves drafts separately from your published snapshot. Visitors continue seeing the last published version until you click Publish again.',
  },
];
