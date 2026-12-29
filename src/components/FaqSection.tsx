import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, type FaqItem } from '../data/siteContent';
import { Reveal } from './Reveal';

type CategoryFilter = 'All' | FaqItem['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Editions',
  'Orders & Payment',
  'Delivery',
];

export function FaqSection() {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const visibleFaqs =
    filter === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === filter);

  return (
    <section
      id="faqs"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1000px] px-6 md:px-10">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[13px] font-medium tracking-wide text-[var(--accent)]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2.2rem,4vw,3.25rem)] font-semibold leading-[1.1] text-[var(--text-primary)]">
              Everything You Need to Know
            </h2>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter FAQs by topic"
            className="inline-flex flex-wrap items-center gap-1 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => {
                  setFilter(cat);
                  const firstMatch =
                    cat === 'All'
                      ? FAQ_ITEMS[0]
                      : FAQ_ITEMS.find((i) => i.category === cat);
                  setOpenId(firstMatch ? firstMatch.id : null);
                }}
                className={`whitespace-nowrap shrink-0 rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                  filter === cat
                    ? 'bg-[var(--cta-bg)] text-[var(--cta-text)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Accordion List */}
        <div className="mt-12 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] bg-[var(--bg-card)]">
          {visibleFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition-colors duration-200 hover:bg-white/[0.04] md:px-7"
                >
                  <div>
                    <p className="text-[11px] font-medium text-[var(--accent)]">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-[var(--text-primary)] md:text-[22px]">
                      {item.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[var(--accent)] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`panel-${item.id}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[70ch] px-6 pb-6 text-[15px] leading-[1.78] text-[var(--text-secondary)] md:px-7">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
