import { SiteFooter } from '@/features/marketing/components/site-footer';
import { SiteHeader } from '@/features/marketing/components/site-header';

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16">
        <h1 className="font-serif text-[43px] leading-tight font-normal tracking-[-0.02em]">
          Privacy Policy
        </h1>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--color-text-muted)]">
          <p>
            Linkleaf collects the minimum data needed to run your page. We do not use advertising
            trackers, third-party analytics scripts, or cross-site cookies.
          </p>
          <p>
            Page views and link clicks are counted using a daily UTC-rotating salted hash so raw IP
            addresses are never stored. Known bots and link previewers are filtered out.
          </p>
          <p>
            Authentication relies on a single HttpOnly session cookie. Messages submitted through a
            creator&apos;s contact form are stored exclusively for that creator and isolated with
            PostgreSQL Row Level Security.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
