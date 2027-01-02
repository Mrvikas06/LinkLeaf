import { SiteFooter } from '@/features/marketing/components/site-footer';
import { SiteHeader } from '@/features/marketing/components/site-header';

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16">
        <h1 className="font-serif text-[43px] leading-tight font-normal tracking-[-0.02em]">
          About Linkleaf
        </h1>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--color-text-muted)]">
          <p>
            Linkleaf is an open-source link-in-bio platform built for creators, writers, designers,
            and independent studios who want one calm, fast home for everything they share.
          </p>
          <p>
            Every feature is free with no paywalls, tracking cookies, or hidden upgrades. You can
            run it yourself with PostgreSQL and Docker Compose under the MIT license.
          </p>
          <p>
            Public pages render from a single shared component used inside the live editor preview,
            ensuring what you craft in your workspace is exactly what your visitors see.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
