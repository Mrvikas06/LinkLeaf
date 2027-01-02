import { FaqSection } from '@/features/marketing/components/faq-section';
import { PersonaExamples } from '@/features/marketing/components/persona-examples';
import { SiteFooter } from '@/features/marketing/components/site-footer';
import { SiteHeader } from '@/features/marketing/components/site-header';
import { ThemePlayground } from '@/features/marketing/components/theme-playground';
import { UsernameClaimHero } from '@/features/marketing/components/username-claim-hero';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <SiteHeader />
      <main>
        <UsernameClaimHero />
        <PersonaExamples />
        <ThemePlayground />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}
