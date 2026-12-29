import { useState } from 'react';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import {
  IMPORTANT_ORDER_INFO,
  ORDER_CONFIRMATION_COPY,
  ORDER_LINKS,
  ORDER_STEPS,
} from '../data/siteContent';
import { Reveal } from './Reveal';

export function OrderGuideSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = ORDER_STEPS[activeIndex];

  return (
    <section
      id="order-guide"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-section-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Heading */}
        <Reveal className="max-w-3xl">
          <p className="text-[13px] font-medium tracking-wide text-[var(--accent)]">
            How to Place Your Order
          </p>
          <h2 className="mt-2 font-serif text-[clamp(2.2rem,4vw,3.25rem)] font-semibold leading-[1.1] text-[var(--text-primary)]">
            Simple &amp; Clear Order Process
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Thank you for choosing Humsafar-e-La Taqdeer. Every order is
            important to us, and we aim to make your book-buying experience
            simple and convenient.
          </p>
        </Reveal>

        {/* Interactive 6-Step Journey */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Step Selector List */}
          <div
            role="tablist"
            aria-label="Order process steps"
            className="flex flex-col divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] lg:col-span-5"
          >
            {ORDER_STEPS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center justify-between gap-4 px-4 py-4 text-left transition-colors duration-200 ${
                    active
                      ? 'bg-[var(--bg-card-active)] text-[var(--text-primary)]'
                      : 'bg-transparent text-[var(--text-muted)] hover:bg-white/[0.04] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-serif text-xl font-semibold tabular-nums ${
                        active ? 'text-[var(--accent)]' : 'text-[var(--text-faint)]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`text-sm ${
                        active ? 'font-semibold text-[var(--text-primary)]' : 'font-medium'
                      }`}
                    >
                      {item.title.replace(/^Step \d+ – /, '')}
                    </span>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      active ? 'translate-x-0.5 text-[var(--accent)]' : 'text-[var(--text-faint)]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Active Step Detail Card */}
          <div className="flex flex-col justify-between rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-7 md:p-10 lg:col-span-7">
            <div key={current.step} className="animate-fade-up">
              <p className="font-serif text-5xl font-medium tabular-nums text-[var(--accent)]">
                {current.step} / 06
              </p>
              <h3 className="mt-4 font-serif text-3xl font-semibold text-[var(--text-primary)]">
                {current.title}
              </h3>
              <p className="mt-4 whitespace-pre-line text-[15.5px] leading-[1.8] text-[var(--text-secondary)]">
                {current.detail}
              </p>
              <p className="mt-5 border-t border-[var(--border-subtle)] pt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                {current.note}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                  className="min-h-[40px] rounded-sm border border-[var(--border-strong)] bg-transparent px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={activeIndex === ORDER_STEPS.length - 1}
                  onClick={() =>
                    setActiveIndex((i) => Math.min(ORDER_STEPS.length - 1, i + 1))
                  }
                  className="min-h-[40px] rounded-sm border border-[var(--border-strong)] bg-white/10 px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  Next Step
                </button>
              </div>

              <a
                href={ORDER_LINKS.placeYourOrder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-sm bg-[var(--cta-bg)] px-5 py-2 text-xs font-semibold text-[var(--cta-text)] transition-colors hover:bg-[var(--cta-hover)]"
              >
                Place Your Order
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Important Order Information + Order Confirmation Message */}
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          <Reveal className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 md:p-8">
            <div className="flex items-center gap-2.5 text-[var(--accent)]">
              <Info className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                Important Order Information
              </h3>
            </div>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {IMPORTANT_ORDER_INFO.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            delayMs={90}
            className="flex flex-col justify-between rounded-sm border border-[var(--border-accent-soft)] p-7 md:p-8"
            style={{
              background:
                'linear-gradient(145deg, var(--bg-plaque-from), var(--bg-plaque-via))',
            }}
          >
            <div>
              <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
                {ORDER_CONFIRMATION_COPY.heading}
              </p>
              <p className="mt-4 font-serif text-xl italic leading-relaxed text-[var(--text-primary)]">
                {ORDER_CONFIRMATION_COPY.body}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {ORDER_CONFIRMATION_COPY.thanks}
              </p>
            </div>
            <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
              <p className="text-xs text-[var(--accent)]">{ORDER_CONFIRMATION_COPY.signoff}</p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                {ORDER_CONFIRMATION_COPY.author}
              </p>
              <p className="text-xs text-[var(--text-muted)]">{ORDER_CONFIRMATION_COPY.role}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
