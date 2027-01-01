/**
 * Normalizes an HTTP referrer into a clean lowercase hostname, dropping self-referrers and paths.
 */
export function normalizeReferrer(raw: string | null | undefined, ownHost?: string): string | null {
  const value = (raw ?? '').trim();
  if (!value) return null;

  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    if (!host) return null;

    if (ownHost && host === ownHost.toLowerCase().replace(/^www\./, '')) {
      return null;
    }
    return host.slice(0, 120);
  } catch {
    return null;
  }
}

/**
 * Extracts a validated 2-letter uppercase ISO country code from hosting headers.
 */
export function extractCountryCode(headers: Headers): string | null {
  const raw =
    headers.get('x-vercel-ip-country') ??
    headers.get('cf-ipcountry') ??
    headers.get('x-country-code') ??
    '';
  const cleaned = raw.trim().toUpperCase();
  if (/^[A-Z]{2}$/.test(cleaned) && cleaned !== 'XX') {
    return cleaned;
  }
  return null;
}
