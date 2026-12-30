export interface UnfurledMetadata {
  title: string;
  description: string;
  imageUrl: string | null;
}

function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .trim();
}

function extractMetaContent(html: string, attrName: string, attrValue: string): string | null {
  const escaped = attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const patternA = new RegExp(
    `<meta[^>]*\\b${attrName}=["']${escaped}["'][^>]*\\bcontent=["']([^"']*)["'][^>]*>`,
    'i',
  );
  const patternB = new RegExp(
    `<meta[^>]*\\bcontent=["']([^"']*)["'][^>]*\\b${attrName}=["']${escaped}["'][^>]*>`,
    'i',
  );

  const match = patternA.exec(html) ?? patternB.exec(html);
  return match?.[1] ? decodeHtmlEntities(match[1]) : null;
}

function extractTitleTag(html: string): string | null {
  const match = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html);
  return match?.[1] ? decodeHtmlEntities(match[1].replace(/\s+/g, ' ')) : null;
}

function resolveSafeImageUrl(raw: string | null, baseUrl: string): string | null {
  if (!raw) return null;
  try {
    const resolved = new URL(raw, baseUrl);
    if (resolved.protocol !== 'http:' && resolved.protocol !== 'https:') {
      return null;
    }
    return resolved.toString();
  } catch {
    return null;
  }
}

/**
 * Extracts OpenGraph and fallback HTML title, description, and image URL safely.
 */
export function parseUnfurledHtml(html: string, baseUrl: string): UnfurledMetadata {
  const title =
    extractMetaContent(html, 'property', 'og:title') ??
    extractMetaContent(html, 'name', 'twitter:title') ??
    extractTitleTag(html) ??
    '';

  const description =
    extractMetaContent(html, 'property', 'og:description') ??
    extractMetaContent(html, 'name', 'description') ??
    extractMetaContent(html, 'name', 'twitter:description') ??
    '';

  const rawImage =
    extractMetaContent(html, 'property', 'og:image') ??
    extractMetaContent(html, 'name', 'twitter:image') ??
    null;

  return {
    title: title.slice(0, 80),
    description: description.slice(0, 160),
    imageUrl: resolveSafeImageUrl(rawImage, baseUrl),
  };
}
