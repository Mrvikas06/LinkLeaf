import { AuthForm } from '@/features/auth/components/auth-form';
import { DesignChoiceSaver } from '@/features/marketing/components/design-choice-saver';

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{
    error?: string;
    next?: string;
    username?: string;
    theme?: string;
    font?: string;
    corner?: string;
    layout?: string;
  }>;
}) {
  const { error, next, username, theme, font, corner, layout } = await searchParams;
  const hasSelection = Boolean(username || theme || font || corner || layout);

  return (
    <main className="container-editorial flex min-h-screen flex-col items-center justify-center gap-4 py-16">
      <DesignChoiceSaver choice={{ username, theme, font, corner, layout }} />
      {hasSelection && (
        <p className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1.5 text-xs font-medium text-[var(--color-text-muted)]">
          {username ? `Handle: @${username}` : ''}
          {username && theme ? ' · ' : ''}
          {theme ? `Theme: ${theme}` : ''}
          {(username || theme) && layout ? ' · ' : ''}
          {layout ? `Layout: ${layout}` : ''}
        </p>
      )}
      <AuthForm mode="signup" initialError={error} nextPath={next} />
    </main>
  );
}
