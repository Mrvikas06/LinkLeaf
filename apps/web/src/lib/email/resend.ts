export interface SendEmailInput {
  to: string;
  subject: string;
  text: string;
  html?: string;
}

export interface SendEmailResult {
  delivered: boolean;
  providerId?: string;
}

/**
 * Sends a transactional email via Resend REST API (or logs in local dev if RESEND_API_KEY is unset).
 */
export async function sendEmail(
  input: SendEmailInput,
  fetchFn: typeof fetch = fetch,
): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.EMAIL_FROM?.trim() || 'Linkleaf <onboarding@resend.dev>';

  if (!apiKey) {
    console.warn(`[Linkleaf dev email] to=${input.to} subject="${input.subject}"\n${input.text}`);
    return { delivered: false };
  }

  const res = await fetchFn('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [input.to],
      subject: input.subject,
      text: input.text,
      ...(input.html ? { html: input.html } : {}),
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Resend API error (${res.status}): ${body}`);
  }

  const data = (await res.json()) as { id?: string };
  return { delivered: true, providerId: data.id };
}

/**
 * Sends an expiring download link email to a visitor.
 */
export async function sendDownloadEmail(
  params: {
    to: string;
    title: string;
    downloadUrl: string;
    creatorName: string;
  },
  fetchFn: typeof fetch = fetch,
): Promise<SendEmailResult> {
  return sendEmail(
    {
      to: params.to,
      subject: `Your download: ${params.title}`,
      text: [
        `Hi there,`,
        ``,
        `Here is your download link for "${params.title}" from ${params.creatorName}:`,
        params.downloadUrl,
        ``,
        `This link expires in 24 hours.`,
      ].join('\n'),
    },
    fetchFn,
  );
}
