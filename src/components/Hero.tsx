import { ArrowRight, BookOpen } from 'lucide-react';
import {
  ASSETS,
  HERO_COPY,
  ORDER_LINKS,
  type BookEdition,
} from '../data/siteContent';
import { BookCover3D } from './BookCover3D';

interface HeroProps {
  selectedCover: 'urdu' | 'roman-urdu';
  onSelectCover: (edition: 'urdu' | 'roman-urdu') => void;
  onInspectCover: (editionId: BookEdition['id']) => void;
}

export function Hero({
  selectedCover,
  onSelectCover,
  onInspectCover,
}: HeroProps) {
  const coverSrc =
    selectedCover === 'urdu' ? ASSETS.coverUrdu : ASSETS.coverRomanUrdu;
  const coverAlt =
    selectedCover === 'urdu'
      ? 'Humsafar-e-La Taqdeer Urdu Edition Book Cover by Rida Fatima'
      : 'Humsafar-e-La Taqdeer Roman Urdu Edition Book Cover by Rida Fatima';

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[var(--bg-canvas)] pt-28 pb-16 md:pt-36 md:pb-20"
    >
      {/* Subtle Ambient Glows matched to active theme */}
      <div
        aria-hidden="true"
        className="animate-glow-pulse pointer-events-none absolute -top-24 right-0 h-[620px] w-[620px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, var(--glow-a) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-40 h-[440px] w-[440px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, var(--glow-b) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Two-Column Split Hero */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Verbatim Literary World Copy */}
          <div className="animate-fade-up lg:col-span-7">
            <p className="text-[13px] font-medium tracking-wide text-[var(--accent)]">
              <span>{HERO_COPY.name}</span>
              <span className="mx-2 text-[var(--text-faint)]" aria-hidden="true">·</span>
              <span className="text-[var(--text-muted)]">{HERO_COPY.role}</span>
            </p>

            <h1 className="mt-4 font-serif text-[clamp(2.65rem,5vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-[var(--text-primary)]">
              Welcome to My Literary World
            </h1>

            <p className="mt-4 font-serif text-xl italic text-[var(--accent)] md:text-2xl">
              {HERO_COPY.tagline}
            </p>

            <p className="mt-4 text-base font-semibold leading-snug text-[var(--text-primary)] md:text-lg">
              {HERO_COPY.subheading}
            </p>

            <div className="mt-6 max-w-[60ch] space-y-4 text-[15px] leading-[1.78] tracking-[0.008em] text-[var(--text-secondary)]">
              {HERO_COPY.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
              <p className="pt-1 font-serif text-lg italic text-[var(--accent-soft)]">
                {HERO_COPY.closingLine}
              </p>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={ORDER_LINKS.orderYourCopy}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap shrink-0 rounded-sm bg-[var(--cta-bg)] px-7 py-3 text-sm font-semibold text-[var(--cta-text)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--cta-hover)]"
                style={{ boxShadow: '0 14px 34px -12px var(--cta-shadow)' }}
              >
                Order Your Copy
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#about-novel"
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap shrink-0 rounded-sm border border-[var(--border-strong)] bg-white/[0.03] px-7 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent)] hover:bg-white/[0.08]"
              >
                <BookOpen className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                Explore the Novel
              </a>
            </div>
          </div>

          {/* Right Column: Interactive 3D Book Cover Showcase */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="relative w-full max-w-[330px] sm:max-w-[350px]">
              {/* Framed Arch Backdrop */}
              <div
                aria-hidden="true"
                className="absolute -inset-x-6 -top-6 bottom-6 rounded-t-full border border-[var(--border-accent-soft)]"
                style={{
                  background:
                    'linear-gradient(180deg, var(--bg-plaque-from) 0%, var(--bg-plaque-via) 55%, transparent 100%)',
                }}
              />
              <div className="relative pt-4">
                <BookCover3D
                  key={selectedCover}
                  src={coverSrc}
                  alt={coverAlt}
                  onInspect={() => onInspectCover(selectedCover)}
                />
              </div>
            </div>

            {/* Interactive Edition Cover Switcher */}
            <div className="mt-10 flex flex-col items-center gap-3">
              <div
                role="tablist"
                aria-label="Preview book cover edition"
                className="inline-flex items-center gap-1 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCover === 'urdu'}
                  onClick={() => onSelectCover('urdu')}
                  className={`whitespace-nowrap shrink-0 rounded-sm px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                    selectedCover === 'urdu'
                      ? 'bg-[var(--cta-bg)] text-[var(--cta-text)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Urdu Cover
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCover === 'roman-urdu'}
                  onClick={() => onSelectCover('roman-urdu')}
                  className={`whitespace-nowrap shrink-0 rounded-sm px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                    selectedCover === 'roman-urdu'
                      ? 'bg-[var(--cta-bg)] text-[var(--cta-text)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Roman Urdu Cover
                </button>
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                Move cursor over cover to tilt · Click to view full artwork
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width Key Edition Summary Row Below Hero Split */}
        <div className="mt-16 grid grid-cols-2 gap-6 border-y border-[var(--border-subtle)] py-7 md:grid-cols-4 md:gap-8">
          <div>
            <p className="text-xs text-[var(--text-muted)]">Urdu Edition</p>
            <p className="mt-1 font-serif text-2xl font-semibold tabular-nums text-[var(--text-primary)]">
              Rs. 3,000
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-faint)] line-through tabular-nums">
              Original price 5,500
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-muted)]">Roman Urdu Edition</p>
            <p className="mt-1 font-serif text-2xl font-semibold tabular-nums text-[var(--text-primary)]">
              Rs. 3,000
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-faint)] line-through tabular-nums">
              Original price 5,500
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-muted)]">Digital PDF Edition</p>
            <p className="mt-1 font-serif text-2xl font-semibold tabular-nums text-[var(--text-primary)]">
              Rs. 1,199
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">Phone, tablet &amp; laptop</p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-muted)]">Print Parcel Bonus</p>
            <p className="mt-1 font-serif text-2xl font-semibold text-[var(--accent)]">
              Free Delivery
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">Signed note &amp; bookmarks</p>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Ribbon Divider */}
      <div
        aria-hidden="true"
        className="mt-12 overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-marquee)] py-3.5"
      >
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap font-serif text-base italic tracking-wide text-[var(--accent-soft)]">
          {[
            'Humsafar-e-La Taqdeer',
            'Love & Distance',
            'Sacrifice & Silence',
            'Unpredictable Turns of Destiny',
            "Women's Rights & Dignity",
            'Rida Fatima',
            'Humsafar-e-La Taqdeer',
            'Love & Distance',
            'Sacrifice & Silence',
            'Unpredictable Turns of Destiny',
            "Women's Rights & Dignity",
            'Rida Fatima',
          ].map((phrase, idx) => (
            <span key={idx} className="inline-flex items-center gap-10">
              <span>{phrase}</span>
              <span className="text-[var(--accent-dot)]" aria-hidden="true">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
