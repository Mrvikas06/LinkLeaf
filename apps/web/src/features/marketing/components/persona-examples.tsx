import { PageRenderer } from '@/features/blocks/components/page-renderer';
import { buildThemeCssVars } from '@/features/themes';
import { PERSONA_EXAMPLES } from '../data';

/**
 * Showcases fictional creator profiles rendered with the shared PageRenderer.
 */
export function PersonaExamples() {
  return (
    <section id="examples" className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center">
        <h2 className="font-serif text-[36px] leading-tight font-normal tracking-[-0.02em] text-[var(--color-text)] sm:text-[43px]">
          Made for every kind of creator
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-[var(--color-text-muted)]">
          Three fictional pages built with the exact same renderer you get in the editor.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {PERSONA_EXAMPLES.map((persona) => (
          <div key={persona.id} className="flex flex-col gap-3">
            <div
              style={buildThemeCssVars(persona.page)}
              className="flex-1 rounded-[20px] border border-[var(--color-border)] bg-[var(--color-bg)] p-3 shadow-[0_6px_20px_rgba(0,0,0,0.12)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
            >
              <PageRenderer profile={persona.profile} page={persona.page} blocks={persona.blocks} />
            </div>
            <p className="text-center text-sm text-[var(--color-text-muted)]">
              <strong className="font-medium text-[var(--color-text)]">
                {persona.profile.name}
              </strong>{' '}
              &mdash; {persona.role}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
