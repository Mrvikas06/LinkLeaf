import { parseUnfurledHtml, type UnfurledMetadata } from './html';
import { assertSafePublicUrl, type DnsLookupFn } from './ssrf';

export interface UnfurlOptions {
  fetchFn?: typeof fetch;
  lookupFn?: DnsLookupFn;
  maxRedirects?: number;
  timeoutMs?: number;
  maxBytes?: number;
}

const DEFAULT_MAX_REDIRECTS = 3;
const DEFAULT_TIMEOUT_MS = 4000;
const DEFAULT_MAX_BYTES = 512 * 1024;

async function readLimitedText(response: Response, maxBytes: number): Promise<string> {
  if (!response.body) {
    const text = await response.text();
    if (Buffer.byteLength(text, 'utf8') > maxBytes) {
      throw new Error('Response body exceeds maximum allowed size');
    }
    return text;
  }

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        throw new Error('Response body exceeds maximum allowed size');
      }
      chunks.push(value);
    }
  }

  return Buffer.concat(chunks.map((c) => Buffer.from(c))).toString('utf8');
}

/**
 * Safely fetches a public URL with SSRF checks on every redirect hop, timeout, and size limits.
 */
export async function unfurlUrl(
  rawUrl: string,
  options: UnfurlOptions = {},
): Promise<UnfurledMetadata> {
  const fetchFn = options.fetchFn ?? fetch;
  const maxRedirects = options.maxRedirects ?? DEFAULT_MAX_REDIRECTS;
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const maxBytes = options.maxBytes ?? DEFAULT_MAX_BYTES;

  let currentUrl = (await assertSafePublicUrl(rawUrl, options.lookupFn)).toString();

  for (let hop = 0; hop <= maxRedirects; hop += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    let response: Response;
    try {
      response = await fetchFn(currentUrl, {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'user-agent': 'LinkleafUnfurlBot/1.0 (+https://linkleaf.org)',
          accept: 'text/html,application/xhtml+xml',
        },
      });
    } finally {
      clearTimeout(timer);
    }

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get('location');
      if (!location) {
        throw new Error('Redirect response missing Location header');
      }
      if (hop === maxRedirects) {
        throw new Error('Too many redirects');
      }
      const nextTarget = new URL(location, currentUrl).toString();
      currentUrl = (await assertSafePublicUrl(nextTarget, options.lookupFn)).toString();
      continue;
    }

    if (!response.ok) {
      throw new Error(`Target responded with status ${response.status}`);
    }

    const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';
    if (
      contentType &&
      !contentType.includes('text/html') &&
      !contentType.includes('application/xhtml+xml')
    ) {
      throw new Error('URL did not return an HTML document');
    }

    const html = await readLimitedText(response, maxBytes);
    return parseUnfurledHtml(html, currentUrl);
  }

  throw new Error('Too many redirects');
}
