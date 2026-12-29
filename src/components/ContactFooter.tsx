import { ArrowUpRight, BookOpen, Copy, Instagram, Mail, RotateCcw } from 'lucide-react';
import { ORDER_LINKS, SITE_CONTACT } from '../data/siteContent';
import { Reveal } from './Reveal';

export type SiteTheme = 'navy' | 'maroon';

interface ContactFooterProps {
  theme: SiteTheme;
  onChangeTheme: (theme: SiteTheme) => void;
  onOpenPrivacy: () => void;
  onReplayIntro: () => void;
  onNotify: (msg: string) => void;
}

export function ContactFooter({
  theme,
  onChangeTheme,
  onOpenPrivacy,
  onReplayIntro,
  onNotify,
}: ContactFooterProps) {
  const copyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      onNotify(`${label} copied.`);
    } catch {
      onNotify(`Could not copy ${label.toLowerCase()}.`);
    }
  };

  return (
    <>
      {/* Contact Section */}
      <section
        id="contact"
        className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="text-[13px] font-medium tracking-wide text-[var(--accent)]">
                Contact Me
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2.2rem,4vw,3.25rem)] font-semibold leading-[1.1] text-[var(--text-primary)]">
                Connect With Rida Fatima
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-[1.75] text-[var(--text-secondary)]">
                Thank you for visiting my official author website. For book
                orders, collaborations, reader feedback and general inquiries,
                feel free to contact me.
              </p>

              <div className="mt-7">
                <a
                  href={ORDER_LINKS.placeYourOrder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-sm bg-[var(--cta-bg)] px-7 py-3 text-sm font-semibold text-[var(--cta-text)] transition-colors duration-200 hover:bg-[var(--cta-hover)]"
                >
                  Place Your Order
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal delayMs={90} className="lg:col-span-6">
              <div className="divide-y divide-[var(--border-subtle)] rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-card)]">
                {/* Instagram */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                  <div className="flex items-center gap-4">
                    <Instagram
                      className="h-5 w-5 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-[var(--text-muted)]">Instagram</p>
                      <a
                        href={SITE_CONTACT.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-serif text-xl font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                      >
                        {SITE_CONTACT.instagramHandle}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(SITE_CONTACT.instagramHandle, 'Instagram handle')
                    }
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </button>
                </div>

                {/* Email */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                  <div className="flex min-w-0 items-center gap-4">
                    <Mail
                      className="h-5 w-5 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-[var(--text-muted)]">Email</p>
                      <a
                        href={`mailto:${SITE_CONTACT.email}`}
                        className="block truncate font-serif text-xl font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                      >
                        {SITE_CONTACT.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(SITE_CONTACT.email, 'Email address')}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </button>
                </div>

                {/* Book Title */}
                <div className="flex items-center gap-4 p-6">
                  <BookOpen
                    className="h-5 w-5 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[var(--text-muted)]">Debut Novel</p>
                    <p className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                      {SITE_CONTACT.bookTitle}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Deep Footer */}
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-deep)] py-12 text-[var(--text-primary)]">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="flex flex-col justify-between gap-8 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-center">
            <div>
              <p className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
                {SITE_CONTACT.author}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Author of {SITE_CONTACT.bookTitle}
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-[var(--text-secondary)]"
            >
              <a href="#home" className="transition-colors hover:text-[var(--text-primary)]">
                Home
              </a>
              <a href="#about-novel" className="transition-colors hover:text-[var(--text-primary)]">
                About My Novel
              </a>
              <a href="#editions" className="transition-colors hover:text-[var(--text-primary)]">
                Editions
              </a>
              <a href="#order-guide" className="transition-colors hover:text-[var(--text-primary)]">
                Order Guide
              </a>
              <a href="#about-author" className="transition-colors hover:text-[var(--text-primary)]">
                About the Author
              </a>
              <a href="#faqs" className="transition-colors hover:text-[var(--text-primary)]">
                FAQs
              </a>
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 text-[var(--accent)] transition-colors hover:text-[var(--text-primary)]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Replay Intro
              </button>
            </nav>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
            <p>© 2026 {SITE_CONTACT.websiteName} All Rights Reserved</p>

            {/* Discreet Theme Switcher (Midnight Navy & Preserved Dark Maroon) */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[11px] text-[var(--text-faint)]">Theme</span>
              <div
                role="tablist"
                aria-label="Select website color theme"
                className="inline-flex items-center gap-1 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-card)] p-0.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={theme === 'navy'}
                  onClick={() => onChangeTheme('navy')}
                  className={`whitespace-nowrap shrink-0 rounded-sm px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    theme === 'navy'
                      ? 'bg-[var(--cta-bg)] text-[var(--cta-text)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Midnight Navy
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={theme === 'maroon'}
                  onClick={() => onChangeTheme('maroon')}
                  className={`whitespace-nowrap shrink-0 rounded-sm px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    theme === 'maroon'
                      ? 'bg-[var(--cta-bg)] text-[var(--cta-text)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Dark Maroon
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
