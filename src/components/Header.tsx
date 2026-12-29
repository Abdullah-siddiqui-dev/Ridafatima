import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ORDER_LINKS, SITE_CONTACT } from '../data/siteContent';

const NAV_LINKS = [
  { label: 'About Novel', href: '#about-novel' },
  { label: 'Editions', href: '#editions' },
  { label: 'Order Guide', href: '#order-guide' },
  { label: 'Author', href: '#about-author' },
  { label: 'FAQs', href: '#faqs' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 backdrop-blur-md ${
        scrolled
          ? 'border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95'
          : 'border-b border-transparent bg-[var(--bg-canvas)]/75'
      }`}
    >
      {/* Top Scroll Reading Progress Bar */}
      <div aria-hidden="true" className="h-[2px] w-full bg-white/5">
        <div
          className="h-full origin-left transition-transform duration-150 ease-out"
          style={{
            transform: `scaleX(${progress / 100})`,
            background:
              'linear-gradient(90deg, var(--progress-start), var(--progress-mid), var(--progress-end))',
          }}
        />
      </div>

      {/* Strict 3-Zone Top Bar Contract */}
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4 md:px-10">
        {/* Zone 1: Single Wordmark Element */}
        <a
          href="#home"
          className="whitespace-nowrap shrink-0 font-serif text-2xl font-semibold tracking-tight text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
        >
          {SITE_CONTACT.author}
        </a>

        {/* Zone 2: 5 Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-underline whitespace-nowrap shrink-0 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={ORDER_LINKS.placeYourOrder}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden whitespace-nowrap shrink-0 rounded-sm bg-[var(--cta-bg)] px-5 py-2.5 text-[13px] font-semibold text-[var(--cta-text)] transition-colors duration-200 hover:bg-[var(--cta-hover)] lg:inline-flex"
          >
            Order Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--border-strong)] text-[var(--text-primary)] transition-colors hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-section-alt)] px-6 py-5 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[var(--border-subtle)] text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={ORDER_LINKS.placeYourOrder}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[var(--cta-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--cta-text)] transition-colors hover:bg-[var(--cta-hover)]"
            >
              Order Now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
