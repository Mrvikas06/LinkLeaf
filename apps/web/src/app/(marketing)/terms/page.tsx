import { SiteFooter } from '@/features/marketing/components/site-footer';
import { SiteHeader } from '@/features/marketing/components/site-header';

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16">
        <h1 className="font-serif text-[43px] leading-tight font-normal tracking-[-0.02em]">
          Terms of Service
        </h1>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--color-text-muted)]">
          <p>
            Linkleaf is provided as open-source software under the MIT License, without warranty of
            any kind. You retain full ownership of the profile content, links, and files you
            publish.
          </p>
          <p>
            Do not use Linkleaf to host malware, phishing links, spam, or unlawful content. Reserved
            application route names cannot be claimed as usernames.
          </p>
          <p>
            You may unpublish your page, export your content, or remove your account at any time.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
