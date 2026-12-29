import type { EditorBlock, EditorPageSettings, EditorProfile } from '@/features/editor/types';
import type { PublishedSnapshot } from '@/features/editor/publish';

export interface SeoSettings {
  title?: string;
  description?: string;
  noIndex?: boolean;
}

export interface PublicPageData {
  profile: EditorProfile;
  page: EditorPageSettings & {
    seo: SeoSettings;
    favicon_url: string | null;
  };
  blocks: EditorBlock[];
  publishedAt: string | null;
}

export interface PublishedPageRecord {
  user_id: string;
  username: string;
  name: string;
  bio: string;
  avatar_url: string | null;
  socials: Record<string, string> | null;
  page_id: string;
  theme: string;
  font: string;
  corner: string;
  layout: EditorPageSettings['layout'];
  seo: SeoSettings | null;
  favicon_url: string | null;
  published: boolean;
  published_snapshot: PublishedSnapshot | null;
}
