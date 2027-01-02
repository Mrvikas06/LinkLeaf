export interface SignupDesignParams {
  username?: string;
  theme?: string;
  font?: string;
  corner?: string;
  layout?: string;
}

/**
 * Builds a /signup URL carrying an optional claimed username and playground design choices.
 */
export function buildSignupHref(params: SignupDesignParams): string {
  const query = new URLSearchParams();
  const username = params.username?.trim().toLowerCase();
  if (username) query.set('username', username);
  if (params.theme?.trim()) query.set('theme', params.theme.trim());
  if (params.font?.trim()) query.set('font', params.font.trim());
  if (params.corner?.trim()) query.set('corner', params.corner.trim());
  if (params.layout === 'plain' || params.layout === 'card') {
    query.set('layout', params.layout);
  }
  const qs = query.toString();
  return qs ? `/signup?${qs}` : '/signup';
}
