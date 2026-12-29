import { NOVEL_COPY } from '../data/siteContent';
import { Reveal } from './Reveal';

export function AboutNovelSection() {
  return (
    <section
      id="about-novel"
      className="scroll-mt-24 bg-[var(--bg-section-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Section Heading */}
        <Reveal className="max-w-3xl">
          <p className="text-[13px] font-medium tracking-wide text-[var(--accent)]">
            {NOVEL_COPY.sectionLabel}
          </p>
          <h2 className="mt-2.5 font-serif text-[clamp(2.2rem,4vw,3.35rem)] font-semibold leading-[1.1] tracking-tight text-[var(--text-primary)]">
            {NOVEL_COPY.title}
          </h2>
          <p className="mt-4 font-serif text-xl italic leading-relaxed text-[var(--text-secondary)] md:text-2xl">
            {NOVEL_COPY.subtitle}
          </p>
        </Reveal>

        {/* Asymmetric Editorial Spread (Pure Typography & Hairline Ornament — Zero AI Images) */}
        <div className="mt-14 grid items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Narrative Column */}
          <Reveal delayMs={80} className="flex flex-col justify-center lg:col-span-7">
            <div className="max-w-[62ch] space-y-5 text-[15.5px] leading-[1.85] tracking-[0.008em] text-[var(--text-secondary)]">
              {NOVEL_COPY.paragraphs.map((para, index) => (
                <p
                  key={index}
                  className={index === 0 ? 'editorial-dropcap' : undefined}
                >
                  {para}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Ornamental Literary Plaque / Pull Quote */}
          <Reveal delayMs={150} className="lg:col-span-5">
            <div
              className="relative flex h-full min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-sm border border-[var(--border-accent-soft)] p-8 text-center md:p-11"
              style={{
                background:
                  'linear-gradient(145deg, var(--bg-plaque-from), var(--bg-plaque-via), var(--bg-plaque-to))',
              }}
            >
              {/* Delicate SVG Ornamental Corner Filigree */}
              <svg
                aria-hidden="true"
                viewBox="0 0 60 60"
                className="pointer-events-none absolute left-4 top-4 h-9 w-9 text-[var(--accent)] opacity-35"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              >
                <path d="M4 56V16C4 9.373 9.373 4 16 4H56" />
                <path d="M12 36V20C12 15.582 15.582 12 20 12H36" />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 60 60"
                className="pointer-events-none absolute bottom-4 right-4 h-9 w-9 rotate-180 text-[var(--accent)] opacity-35"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              >
                <path d="M4 56V16C4 9.373 9.373 4 16 4H56" />
                <path d="M12 36V20C12 15.582 15.582 12 20 12H36" />
              </svg>

              {/* Minimal Crescent Emblem echoing the moonlit book cover */}
              <svg
                aria-hidden="true"
                viewBox="0 0 48 48"
                className="h-10 w-10 text-[var(--accent)]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              >
                <path d="M30 10c-8.5 1.8-14 10-12.2 18.6C19.3 36.2 26 41.2 33.4 40.2c-4.2 3.1-9.6 4.4-15.1 3.2C9.5 41.4 4 32.6 6 23.8 8 15 16.8 9.5 25.6 11.5c1.6.4 3.1.9 4.4 1.7V10z" />
                <circle cx="33" cy="18" r="1.5" fill="currentColor" stroke="none" />
              </svg>

              <blockquote className="mt-6">
                <p className="font-serif text-[22px] italic leading-[1.55] text-[var(--text-primary)] md:text-[25px]">
                  “{NOVEL_COPY.pullQuote}”
                </p>
              </blockquote>

              <div className="mt-6 h-px w-16 bg-[var(--accent)] opacity-40" aria-hidden="true" />
              <p className="mt-4 text-xs tracking-widest text-[var(--accent)]">
                Humsafar-e-La Taqdeer
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">Rida Fatima</p>
            </div>
          </Reveal>
        </div>

        {/* Four Editorial Theme Columns */}
        <div className="mt-16 grid gap-8 border-t border-[var(--border-subtle)] pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {NOVEL_COPY.themes.map((theme, idx) => (
            <Reveal key={theme.index} delayMs={idx * 70}>
              <p className="font-serif text-3xl font-medium tabular-nums text-[var(--accent)]">
                {theme.index}.
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[var(--text-primary)]">
                {theme.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {theme.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
