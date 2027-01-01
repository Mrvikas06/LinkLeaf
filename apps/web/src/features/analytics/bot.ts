const BOT_UA_PATTERN =
  /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|whatsapp|slackbot|discordbot|telegrambot|twitterbot|linkedinbot|pinterest|preview|lighthouse|pagespeed|headlesschrome|phantomjs|puppeteer|playwright|curl\/|wget\/|python-requests|go-http-client|uptime|pingdom|datadog/i;

/**
 * Returns true if the HTTP User-Agent string belongs to a known bot, crawler, or previewer.
 */
export function isBotUserAgent(userAgent: string | null | undefined): boolean {
  const value = (userAgent ?? '').trim();
  if (!value || value.length < 8) {
    return true;
  }
  return BOT_UA_PATTERN.test(value);
}
