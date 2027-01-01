import { createHmac } from 'node:crypto';

function getUtcDayKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function getAnalyticsSecret(override?: string): string {
  return (
    override ?? process.env.ANALYTICS_SALT_SECRET ?? process.env.AUTH_SECRET ?? 'dev-analytics-salt'
  );
}

/**
 * Generates a daily rotating salted HMAC-SHA256 visitor hash without storing raw IPs or cookies.
 */
export function computeVisitorHash(params: {
  ip: string;
  userAgent: string;
  date?: Date;
  secret?: string;
}): string {
  const dayKey = getUtcDayKey(params.date ?? new Date());
  const dailySalt = createHmac('sha256', getAnalyticsSecret(params.secret))
    .update(`linkleaf-day:${dayKey}`)
    .digest('hex');

  return createHmac('sha256', dailySalt).update(`${params.ip}|${params.userAgent}`).digest('hex');
}
