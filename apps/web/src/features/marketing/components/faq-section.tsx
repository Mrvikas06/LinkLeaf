import { FAQ_ITEMS } from '../data';

/**
 * Accessible FAQ accordion rendered with native details/summary elements.
 */
export function FaqSection() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-16">
      <div className="text-center">
        <h2 className="font-serif text-[36px] leading-tight font-normal tracking-[-0.02em] text-[var(--color-text)] sm:text-[43px]">
          Frequently asked questions
        </h2>
      </div>

      <div className="mt-10 divide-y divide-[var(--color-border)] rounded-[20px] border border-[var(--color-border)] bg-[var(--color-surface)] px-6 shadow-[0_6px_20px_rgba(0,0,0,0.12)]">
        {FAQ_ITEMS.map((item) => (
          <details key={item.question} className="group py-4">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-[var(--color-text)] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="shrink-0 font-mono text-lg text-[var(--color-accent)] transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-2 pb-1 text-base leading-relaxed text-[var(--color-text-muted)]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
