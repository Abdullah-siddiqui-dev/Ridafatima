import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Mail,
  MessageSquareHeart,
} from 'lucide-react';
import {
  BOOK_EDITIONS,
  SITE_CONTACT,
  buildPrefilledGoogleFormUrl,
  type OrderFormValues,
} from '../data/siteContent';
import { Reveal } from './Reveal';

interface OrderFormSectionProps {
  personalNote: string;
  onPersonalNoteChange: (note: string) => void;
  onOpenChat: () => void;
  onNotify: (message: string) => void;
}

export function OrderFormSection({
  personalNote,
  onPersonalNoteChange,
  onOpenChat,
  onNotify,
}: OrderFormSectionProps) {
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [edition, setEdition] = useState<OrderFormValues['edition']>('urdu');
  const [copies, setCopies] = useState(1);
  const [copied, setCopied] = useState(false);

  const selectedEdition =
    BOOK_EDITIONS.find((e) => e.id === edition) ?? BOOK_EDITIONS[0];
  const totalPrice = selectedEdition.price * copies;

  const formValues: OrderFormValues = useMemo(
    () => ({
      fullName,
      whatsapp,
      city,
      address,
      edition,
      copies,
      personalNote,
    }),
    [fullName, whatsapp, city, address, edition, copies, personalNote]
  );

  const googleFormUrl = useMemo(
    () => buildPrefilledGoogleFormUrl(formValues),
    [formValues]
  );

  const orderSummaryText = useMemo(() => {
    const lines = [
      'Book Order — Humsafar-e-La Taqdeer',
      `Full Name: ${fullName.trim() || '(not entered yet)'}`,
      `WhatsApp Number: ${whatsapp.trim() || '(not entered yet)'}`,
      `City: ${city.trim() || '(not entered yet)'}`,
      `Complete Address: ${address.trim() || '(not entered yet)'}`,
      `Book Edition: ${selectedEdition.name} (${selectedEdition.priceLabel})`,
      `Number of Copies: ${copies}`,
      `Estimated Total: Rs. ${totalPrice.toLocaleString()}`,
    ];
    if (personalNote.trim()) {
      lines.push('');
      lines.push('Personalized Note / Dedication Requested:');
      lines.push(personalNote.trim());
    }
    return lines.join('\n');
  }, [fullName, whatsapp, city, address, selectedEdition, copies, totalPrice, personalNote]);

  const mailtoUrl = useMemo(
    () =>
      `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(
        `Book Order & Personal Note — ${fullName.trim() || 'Reader'}`
      )}&body=${encodeURIComponent(orderSummaryText)}`,
    [fullName, orderSummaryText]
  );

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(orderSummaryText);
      setCopied(true);
      onNotify('Full order and personal note copied.');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify('Could not copy order details.');
    }
  };

  return (
    <section
      id="order-form"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium tracking-wide text-[var(--accent)]">
              Order &amp; Personal Note Form
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2.2rem,4vw,3.25rem)] font-semibold leading-[1.1] text-[var(--text-primary)]">
              Prepare Your Order With a Personal Note
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
            Fill in your delivery details and optional dedication below. Any
            message written in the Personal Note chat automatically appears here.
          </p>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Interactive Order + Personal Note Form */}
          <Reveal className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 md:p-8 lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="order-fullname"
                  className="block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Full Name
                </label>
                <input
                  id="order-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1.5 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--bg-input)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="order-whatsapp"
                  className="block text-xs font-medium text-[var(--text-secondary)]"
                >
                  WhatsApp Number
                </label>
                <input
                  id="order-whatsapp"
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="03XX-XXXXXXX"
                  className="mt-1.5 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--bg-input)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="order-city"
                  className="block text-xs font-medium text-[var(--text-secondary)]"
                >
                  City
                </label>
                <input
                  id="order-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Lahore, Karachi, Islamabad"
                  className="mt-1.5 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--bg-input)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="order-edition"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Book Edition
                  </label>
                  <select
                    id="order-edition"
                    value={edition}
                    onChange={(e) =>
                      setEdition(e.target.value as OrderFormValues['edition'])
                    }
                    className="mt-1.5 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                  >
                    <option value="urdu">Urdu Edition</option>
                    <option value="roman-urdu">Roman Urdu</option>
                    <option value="pdf">PDF Edition</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="order-copies"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Copies
                  </label>
                  <select
                    id="order-copies"
                    value={copies}
                    onChange={(e) => setCopies(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--bg-input)] px-3 py-2.5 text-sm tabular-nums text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="order-address"
                className="block text-xs font-medium text-[var(--text-secondary)]"
              >
                Complete Delivery Address
              </label>
              <textarea
                id="order-address"
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House / street / area / landmark"
                className="mt-1.5 w-full resize-none rounded-sm border border-[var(--border-strong)] bg-[var(--bg-input)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            {/* Synchronized Personal Note Field */}
            <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="order-personal-note"
                  className="text-xs font-medium text-[var(--accent)]"
                >
                  Personal Note / Dedication for Author (Optional)
                </label>
                <button
                  type="button"
                  onClick={onOpenChat}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                >
                  <MessageSquareHeart className="h-3.5 w-3.5" aria-hidden="true" />
                  Write in chat instead
                </button>
              </div>
              <textarea
                id="order-personal-note"
                rows={3}
                value={personalNote}
                onChange={(e) => onPersonalNoteChange(e.target.value)}
                placeholder="Write the name, occasion, or special message you want Rida Fatima to handwrite inside your copy..."
                className="mt-2 w-full resize-none rounded-sm border border-[var(--border-accent-soft)] bg-[var(--bg-input)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none"
              />
              <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">
                Included with print editions alongside the author&apos;s signature,
                2 premium bookmarks, and 1 book card.
              </p>
            </div>
          </Reveal>

          {/* Right: How Your Order & Note Reach Rida Fatima */}
          <Reveal
            delayMs={90}
            className="flex flex-col justify-between rounded-sm border border-[var(--border-accent-soft)] p-6 md:p-8 lg:col-span-5"
            style={{
              background:
                'linear-gradient(155deg, var(--bg-plaque-from), var(--bg-plaque-via))',
            }}
          >
            <div>
              <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
                Ready to Send to Author
              </p>
              <div className="mt-2 flex items-baseline justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  {selectedEdition.name}
                </h3>
                <span className="font-serif text-3xl font-semibold tabular-nums text-[var(--accent)]">
                  Rs. {totalPrice.toLocaleString()}
                </span>
              </div>

              {/* Live Order + Personal Note Preview */}
              <pre className="mt-4 max-h-[190px] overflow-y-auto whitespace-pre-wrap rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-deep)]/70 p-3.5 font-sans text-xs leading-relaxed text-[var(--text-secondary)]">
                {orderSummaryText}
              </pre>
            </div>

            <div className="mt-6 space-y-2.5">
              {/* 1. Opens real Google Form with Name, WhatsApp, City, Address, Edition, Copies pre-filled */}
              <a
                href={googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[var(--cta-bg)] px-5 py-2.5 text-[13px] font-semibold text-[var(--cta-text)] transition-colors hover:bg-[var(--cta-hover)]"
              >
                1. Open Pre-Filled Google Form
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {/* 2. Sends BOTH Order Details + Personal Note straight to Rida's Email */}
              <a
                href={mailtoUrl}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-2.5 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                2. Send Order + Note via Email
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-deep)]/60 px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  )}
                  {copied ? 'Copied' : 'Copy All'}
                </button>
                <a
                  href={SITE_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-deep)]/60 px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  DM on Instagram
                </a>
              </div>

              <p className="pt-1 text-[11px] leading-relaxed text-[var(--text-muted)]">
                Tip: Submit your order on the Google Form, then send your
                personal note &amp; payment proof via Email, WhatsApp
                confirmation, or Instagram DM.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
