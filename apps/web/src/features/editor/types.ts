import type { SeoSettings } from '@/features/public/types';
import type { BlockType, PageLayout } from '@/lib/db';

export interface EditorProfile {
  user_id: string;
  username: string;
  name: string;
  bio: string;
  avatar_url: string | null;
  socials: Record<string, string>;
}

export interface EditorPageSettings {
  id: string;
  theme: string;
  font: string;
  corner: string;
  layout: PageLayout;
  published: boolean;
  seo?: SeoSettings;
  favicon_url?: string | null;
}

export interface EditorBlock {
  id: string;
  type: BlockType;
  position: number;
  visible: boolean;
  data: Record<string, unknown>;
}

export interface EditorDraft {
  profile: EditorProfile;
  page: EditorPageSettings;
  blocks: EditorBlock[];
}

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';
