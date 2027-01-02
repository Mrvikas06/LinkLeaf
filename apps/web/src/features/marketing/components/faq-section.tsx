import { FAQ_ITEMS } from '../data';

/**
 * Accessible FAQ accordion rendered inside a warm editorial card.
 */
export function FaqSection() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-20">
      <div className="text-center">
        <p className="font-mono text-xs font-medium tracking-[0.14em] text-[var(--color-accent)] uppercase">
          Common questions
        </p>
        <h2 className="mt-2 font-serif text-[36px] leading-tight font-normal tracking-[-0.02em] text-[var(--color-text)] sm:text-[43px]">
          Frequently asked questions
        </h2>
      </div>

      <div className="mt-10 divide-y divide-[var(--color-border)] overflow-hidden rounded-[22px] border-2 border-[var(--color-border)] bg-[var(--color-surface)] px-6 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
        {FAQ_ITEMS.map((item) => (
          <details key={item.question} className="group py-4">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 rounded-[8px] px-1 text-left text-base font-semibold text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] font-mono text-base text-[var(--color-accent)] transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-2 px-1 pb-1 text-base leading-relaxed text-[var(--color-text-muted)]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
