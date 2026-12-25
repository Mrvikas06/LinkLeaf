export type PageLayout = 'plain' | 'card';

export type BlockType =
  | 'link'
  | 'visual_card'
  | 'video'
  | 'music'
  | 'image'
  | 'offer'
  | 'pdf_resume'
  | 'download'
  | 'contact';

export type EventType = 'page_view' | 'block_click';

export type UploadBucket = 'avatars' | 'media' | 'downloads';

export interface UserRow {
  id: string;
  email: string;
  password_hash: string | null;
  google_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProfileRow {
  user_id: string;
  username: string;
  name: string;
  bio: string;
  avatar_url: string | null;
  socials: Record<string, string>;
  created_at: string;
  updated_at: string;
}

export interface PageRow {
  id: string;
  profile_id: string;
  theme: string;
  font: string;
  corner: string;
  layout: PageLayout;
  seo: Record<string, unknown>;
  favicon_url: string | null;
  published: boolean;
  published_snapshot: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

export interface BlockRow {
  id: string;
  page_id: string;
  type: BlockType;
  position: number;
  visible: boolean;
  data: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface EventRow {
  id: string;
  page_id: string;
  block_id: string | null;
  type: EventType;
  visitor_hash: string;
  referrer: string | null;
  country: string | null;
  created_at: string;
}

export interface MessageRow {
  id: string;
  page_id: string;
  name: string;
  email: string;
  body: string;
  read: boolean;
  created_at: string;
}

export interface LeadRow {
  id: string;
  block_id: string;
  email: string;
  created_at: string;
  sent_at: string | null;
}

export interface UploadRow {
  id: string;
  user_id: string;
  bucket: UploadBucket;
  file_key: string;
  mime_type: string;
  size_bytes: number;
  created_at: string;
}
