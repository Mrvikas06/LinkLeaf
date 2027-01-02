import { SiteFooter } from '@/features/marketing/components/site-footer';
import { SiteHeader } from '@/features/marketing/components/site-header';

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16">
        <h1 className="font-serif text-[43px] leading-tight font-normal tracking-[-0.02em]">
          Contact
        </h1>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--color-text-muted)]">
          <p>
            Found a bug, have a feature idea, or want to contribute to Linkleaf? Open an issue or
            pull request on our GitHub repository.
          </p>
          <p>
            For security disclosures, please avoid posting details publicly in an issue thread and
            use private reporting channels documented in the repository.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
