export const APP_NAME = 'Linkleaf';

export const MAX_IMAGE_UPLOAD_BYTES = 2 * 1024 * 1024;
export const MAX_PDF_UPLOAD_BYTES = 5 * 1024 * 1024;

export const RESERVED_USERNAMES = new Set([
  'about',
  'admin',
  'analytics',
  'api',
  'app',
  'auth',
  'blog',
  'contact',
  'dashboard',
  'dev',
  'docs',
  'download',
  'editor',
  'favicon',
  'favicon.ico',
  'health',
  'help',
  'inbox',
  'linkleaf',
  'login',
  'logout',
  'onboarding',
  'privacy',
  'pricing',
  'robots',
  'robots.txt',
  'root',
  'settings',
  'signup',
  'sitemap',
  'sitemap.xml',
  'support',
  'terms',
  'track',
  'unfurl',
  'well-known',
  'www',
]);

/**
 * Returns true when a username is reserved for application routes or system use.
 */
export function isReservedUsername(username: string): boolean {
  return RESERVED_USERNAMES.has(username.trim().toLowerCase());
}
