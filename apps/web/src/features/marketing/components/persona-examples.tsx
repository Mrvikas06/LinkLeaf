import { PageRenderer } from '@/features/blocks/components/page-renderer';
import { buildThemeCssVars } from '@/features/themes';
import { PERSONA_EXAMPLES } from '../data';

/**
 * Showcases fictional creator profiles inside framed preview cards using the shared PageRenderer.
 */
export function PersonaExamples() {
  return (
    <section id="examples" className="mx-auto max-w-6xl px-4 py-20">
      <div className="text-center">
        <p className="font-mono text-xs font-medium tracking-[0.14em] text-[var(--color-accent)] uppercase">
          Live renderer showcase
        </p>
        <h2 className="mt-3 font-serif text-[38px] leading-tight font-normal tracking-[-0.02em] text-[var(--color-text)] sm:text-[46px]">
          Made for every kind of creator
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[var(--color-text-muted)]">
          Three fictional pages rendered with the exact same component powering your live editor
          preview and published URL.
        </p>
      </div>

      <div className="mt-14 grid gap-7 lg:grid-cols-3">
        {PERSONA_EXAMPLES.map((persona) => (
          <article key={persona.id} className="group flex flex-col gap-3">
            <div className="flex flex-1 flex-col overflow-hidden rounded-[22px] border-2 border-[var(--color-text)] bg-[var(--color-surface)] shadow-[6px_6px_0_var(--color-text)] transition-transform duration-200 ease-out group-hover:-translate-y-1.5">
              <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface-raised)] px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]" />
                  <span className="h-2.5 w-2.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]" />
                  <span className="h-2.5 w-2.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]" />
                </div>
                <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--color-text-muted)]">
                  linkleaf/{persona.profile.username}
                </span>
              </div>

              <div
                style={buildThemeCssVars(persona.page)}
                className="flex-1 bg-[var(--color-bg)] p-3 sm:p-4"
              >
                <PageRenderer
                  profile={persona.profile}
                  page={persona.page}
                  blocks={persona.blocks}
                />
              </div>
            </div>

            <div className="px-1 text-center">
              <p className="text-sm font-semibold text-[var(--color-text)]">
                {persona.profile.name}
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">{persona.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
