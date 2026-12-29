import { AUTHOR_COPY } from '../data/siteContent';
import { Reveal } from './Reveal';

export function AuthorSection() {
  return (
    <section
      id="about-author"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-section-feature)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Refined Typographic Author Monogram Crest (Zero AI Images) */}
          <Reveal className="lg:col-span-5">
            <div
              className="relative flex h-full min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-sm border border-[var(--border-accent-soft)] p-10 text-center"
              style={{
                background:
                  'linear-gradient(180deg, var(--bg-deep), var(--bg-plaque-from), var(--bg-deep))',
              }}
            >
              {/* Subtle Circular Hairline Crest */}
              <svg
                aria-hidden="true"
                viewBox="0 0 220 220"
                className="pointer-events-none h-52 w-52 text-[var(--accent)] opacity-35"
                fill="none"
              >
                <circle cx="110" cy="110" r="96" stroke="currentColor" strokeWidth="1" />
                <circle
                  cx="110"
                  cy="110"
                  r="84"
                  stroke="currentColor"
                  strokeWidth="0.7"
                  strokeDasharray="3 5"
                />
                <path
                  d="M110 8V22M110 198V212M8 110H22M198 110H212"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>

              {/* Monogram Centered Inside Crest */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-serif text-[72px] font-medium italic leading-none tracking-tight text-[var(--text-primary)]">
                  RF
                </span>
                <span className="mt-2 h-px w-12 bg-[var(--accent)] opacity-55" aria-hidden="true" />
                <span className="mt-3 text-[11px] font-medium tracking-[0.26em] text-[var(--accent)]">
                  RIDA FATIMA
                </span>
              </div>

              <p className="mt-6 text-xs tracking-wide text-[var(--text-muted)]">
                {AUTHOR_COPY.subtitle}
              </p>
            </div>
          </Reveal>

          {/* Verbatim Author Biography */}
          <Reveal delayMs={100} className="flex flex-col justify-center lg:col-span-7">
            <p className="text-[13px] font-medium tracking-wide text-[var(--accent)]">
              {AUTHOR_COPY.sectionLabel}
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2.4rem,4.4vw,3.6rem)] font-semibold leading-[1.08] text-[var(--text-primary)]">
              {AUTHOR_COPY.name}
            </h2>
            <p className="mt-2 text-sm tracking-wide text-[var(--accent)]">
              {AUTHOR_COPY.subtitle}
            </p>

            <p className="mt-7 font-serif text-xl italic leading-relaxed text-[var(--text-primary)] md:text-2xl">
              {AUTHOR_COPY.lead}
            </p>

            <div className="mt-6 max-w-[62ch] space-y-4 text-[15px] leading-[1.82] tracking-[0.008em] text-[var(--text-secondary)]">
              {AUTHOR_COPY.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
              <p className="font-serif text-lg italic text-[var(--accent-soft)]">
                {AUTHOR_COPY.closing}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
