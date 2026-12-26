const AUTH_ERROR_MESSAGES: Record<string, string> = {
  google_not_configured:
    'Google sign-in is not configured on this server yet. Please use email and password.',
  google_denied: 'Google sign-in was cancelled. You can try again or sign in with email.',
  google_invalid_state: 'Sign-in verification expired. Please try again.',
  google_failed: 'Could not complete Google sign-in. Please try again.',
  session_expired: 'Your session expired. Please sign in again.',
};

/**
 * Maps an auth error code or raw message into a user-friendly message.
 */
export function getAuthErrorMessage(codeOrMessage: string): string {
  return AUTH_ERROR_MESSAGES[codeOrMessage] ?? codeOrMessage;
}
