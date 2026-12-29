import { useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Check,
  Gift,
  Minus,
  PenTool,
  Plus,
  Sparkles,
  Truck,
  ZoomIn,
} from 'lucide-react';
import { BOOK_EDITIONS, type BookEdition } from '../data/siteContent';
import { Reveal } from './Reveal';

interface EditionsSectionProps {
  onInspectCover: (editionId: BookEdition['id']) => void;
}

const KEEPSAKE_ITEMS = [
  {
    icon: Bookmark,
    title: '2 Premium Bookmarks',
    caption: 'Included with every print copy',
  },
  {
    icon: Sparkles,
    title: '1 Premium Book Card',
    caption: 'Collector keepsake card',
  },
  {
    icon: PenTool,
    title: "Author's Signatures + Note",
    caption: 'Signed personally with a cute little note',
  },
  {
    icon: Truck,
    title: 'Free Home Delivery',
    caption: 'No extra shipping charge on print orders',
  },
];

export function EditionsSection({ onInspectCover }: EditionsSectionProps) {
  const [selectedId, setSelectedId] = useState<BookEdition['id']>('urdu');
  const [quantity, setQuantity] = useState(1);

  const selectedEdition =
    BOOK_EDITIONS.find((e) => e.id === selectedId) ?? BOOK_EDITIONS[0];

  const totalPrice = selectedEdition.price * quantity;
  const totalOriginal = selectedEdition.originalPrice
    ? selectedEdition.originalPrice * quantity
    : null;
  const totalSavings = totalOriginal ? totalOriginal - totalPrice : 0;

  return (
    <section
      id="editions"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Heading */}
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium tracking-wide text-[var(--accent)]">
              My Books Edition
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2.2rem,4vw,3.3rem)] font-semibold leading-[1.1] text-[var(--text-primary)]">
              Choose Your Preferred Edition
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
            Print editions include two premium bookmarks, one book card,
            author’s signature with a personal note, and free home delivery.
          </p>
        </Reveal>

        {/* Edition Cards Grid */}
        <div className="mt-14 grid items-stretch gap-7 md:grid-cols-3">
          {BOOK_EDITIONS.map((edition, idx) => {
            const isSelected = edition.id === selectedId;
            return (
              <Reveal key={edition.id} delayMs={idx * 80} className="h-full">
                <article
                  onClick={() => setSelectedId(edition.id)}
                  className={`group flex h-full cursor-pointer flex-col rounded-sm border p-6 transition-all duration-250 ${
                    isSelected
                      ? 'border-[var(--border-accent)] bg-[var(--bg-card-active)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)]'
                  }`}
                  style={
                    isSelected
                      ? { boxShadow: '0 22px 50px -26px var(--cta-shadow)' }
                      : undefined
                  }
                >
                  {/* Exact Original Book Cover Thumbnail */}
                  <div className="relative mb-6 flex justify-center rounded-sm bg-[var(--bg-deep)] px-6 py-7">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspectCover(edition.id);
                      }}
                      aria-label={`Inspect ${edition.name} cover`}
                      className="relative block w-[170px] overflow-hidden rounded-r-[3px] shadow-[0_18px_36px_-10px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:-translate-y-1"
                    >
                      <img
                        src={edition.coverImage}
                        alt={edition.coverAlt}
                        referrerPolicy="no-referrer"
                        className="aspect-[2/3] w-full object-cover"
                      />
                      <span className="absolute bottom-2 right-2 inline-flex h-7 w-7 items-center justify-center rounded-sm bg-[var(--bg-deep)]/90 text-[var(--accent)] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  </div>

                  {/* Metadata */}
                  <p className="text-xs text-[var(--text-muted)]">{edition.scriptNote}</p>

                  <h3 className="mt-1.5 font-serif text-[26px] font-semibold leading-tight text-[var(--text-primary)]">
                    {edition.name}
                  </h3>

                  {/* Pricing */}
                  <div className="mt-3 flex items-baseline gap-3">
                    <span className="font-serif text-3xl font-semibold tabular-nums text-[var(--accent)]">
                      {edition.priceLabel}
                    </span>
                    {edition.originalPriceLabel && (
                      <span className="text-xs text-[var(--text-faint)] line-through tabular-nums">
                        {edition.originalPriceLabel}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {edition.summary}
                  </p>

                  {/* What's Included List */}
                  <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
                    <p className="text-xs font-semibold tracking-wide text-[var(--accent-soft)]">
                      What&apos;s included:
                    </p>
                    <ul className="mt-3 space-y-2.5 text-[13.5px] text-[var(--text-secondary)]">
                      {edition.inclusions.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA anchored at bottom */}
                  <div className="mt-auto pt-7">
                    <a
                      href={edition.orderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-sm px-5 py-2.5 text-[13px] font-semibold transition-colors duration-200 ${
                        isSelected
                          ? 'bg-[var(--cta-bg)] text-[var(--cta-text)] hover:bg-[var(--cta-hover)]'
                          : 'border border-[var(--border-strong)] bg-transparent text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-white/[0.06]'
                      }`}
                    >
                      {edition.buttonLabel}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Typographic Keepsake Parcel + Order Estimator (Zero AI Images) */}
        <Reveal
          delayMs={100}
          className="mt-14 overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)]"
        >
          <div className="grid items-stretch lg:grid-cols-12">
            {/* Typographic Keepsake Panel */}
            <div
              className="flex flex-col justify-between border-b border-[var(--border-subtle)] p-7 md:p-9 lg:col-span-5 lg:border-b-0 lg:border-r"
              style={{
                background:
                  'linear-gradient(155deg, var(--bg-plaque-from), var(--bg-plaque-via))',
              }}
            >
              <div>
                <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
                  Inside Every Print Parcel
                </p>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-[var(--text-primary)]">
                  Packed With Care
                </h3>
              </div>

              <ul className="mt-7 divide-y divide-[var(--border-subtle)]">
                {KEEPSAKE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.title}
                      className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0"
                    >
                      <Icon
                        className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-medium text-[var(--text-primary)]">
                          {item.title}
                        </p>
                        <p className="text-xs text-[var(--text-muted)]">{item.caption}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Interactive Copy Total Estimator */}
            <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-7">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
                  <Gift className="h-4 w-4" aria-hidden="true" />
                  <span>Estimate Your Order</span>
                </div>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-[var(--text-primary)]">
                  {selectedEdition.name}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  Select your edition above and adjust the number of copies to
                  preview your total amount before filling out the order form.
                </p>

                {/* Controls Row */}
                <div className="mt-6 flex flex-wrap items-center gap-6 border-y border-[var(--border-subtle)] py-5">
                  <div>
                    <p className="text-xs text-[var(--text-muted)]">Edition</p>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      {BOOK_EDITIONS.map((ed) => (
                        <button
                          key={ed.id}
                          type="button"
                          onClick={() => setSelectedId(ed.id)}
                          className={`whitespace-nowrap shrink-0 rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors ${
                            selectedId === ed.id
                              ? 'bg-[var(--cta-bg)] text-[var(--cta-text)]'
                              : 'border border-[var(--border-strong)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {ed.name.replace(' Edition', '')}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-[var(--text-muted)]">Copies</p>
                    <div className="mt-2 inline-flex items-center rounded-sm border border-[var(--border-strong)] bg-[var(--bg-input)]">
                      <button
                        type="button"
                        aria-label="Decrease copies"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="inline-flex h-9 w-9 items-center justify-center text-[var(--text-primary)] transition-colors hover:bg-white/10"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[2.5rem] text-center text-sm font-semibold tabular-nums text-[var(--text-primary)]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase copies"
                        onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                        className="inline-flex h-9 w-9 items-center justify-center text-[var(--text-primary)] transition-colors hover:bg-white/10"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Total Output & CTA */}
              <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="text-xs text-[var(--text-muted)]">Estimated Total</p>
                  <div className="mt-1 flex items-baseline gap-3">
                    <span className="font-serif text-4xl font-semibold tabular-nums text-[var(--text-primary)]">
                      Rs. {totalPrice.toLocaleString()}
                    </span>
                    {totalSavings > 0 && (
                      <span className="text-xs font-medium text-[var(--accent)] tabular-nums">
                        Save Rs. {totalSavings.toLocaleString()}
                      </span>
                    )}
                  </div>
                  {selectedEdition.id !== 'pdf' ? (
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                      <Truck className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      Free home delivery included with {quantity}{' '}
                      {quantity === 1 ? 'copy' : 'copies'}
                    </p>
                  ) : (
                    <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                      Digital PDF · Delivered after payment verification
                    </p>
                  )}
                </div>

                <a
                  href={selectedEdition.orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap shrink-0 rounded-sm bg-[var(--cta-bg)] px-7 py-3 text-sm font-semibold text-[var(--cta-text)] transition-colors duration-200 hover:bg-[var(--cta-hover)]"
                >
                  Open Order Form
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
