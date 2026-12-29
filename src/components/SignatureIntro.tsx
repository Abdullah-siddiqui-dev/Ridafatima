import { useEffect, useState } from 'react';

interface SignatureIntroProps {
  onComplete: () => void;
}

const LETTERS = 'Rida Fatima'.split('');

export function SignatureIntro({ onComplete }: SignatureIntroProps) {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    document.body.style.overflow = 'hidden';

    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, 2800);

    const endTimer = window.setTimeout(() => {
      document.body.style.overflow = '';
      onComplete();
    }, 3450);

    return () => {
      document.body.style.overflow = '';
      window.clearTimeout(fadeTimer);
      window.clearTimeout(endTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setFadingOut(true);
    window.setTimeout(() => {
      document.body.style.overflow = '';
      onComplete();
    }, 300);
  };

  return (
    <div
      role="dialog"
      aria-label="Opening animation for Rida Fatima"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg-deep)] px-6 text-center transition-opacity duration-700 ease-out ${
        fadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle Ambient Halo matched to active theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[460px] w-[460px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, var(--glow-intro) 0%, transparent 70%)',
        }}
      />

      <div className="relative flex flex-col items-center">
        {/* Kicker */}
        <p
          className="text-[11px] font-medium tracking-[0.28em] text-[var(--accent)] opacity-0"
          style={{ animation: 'fadeSlideUp 0.65s ease-out 0.1s forwards' }}
        >
          OFFICIAL AUTHOR
        </p>

        {/* Handwritten-Style Progressive Letter & Ink Mask Reveal */}
        <div className="relative mt-4 inline-block px-2 py-1">
          <div className="animate-write-mask flex items-baseline justify-center font-serif text-[clamp(3.2rem,9vw,6.2rem)] font-medium italic leading-none tracking-[0.015em] text-[var(--text-primary)]">
            {LETTERS.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="inline-block opacity-0"
                style={{
                  animation: `fadeSlideUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) ${
                    0.18 + idx * 0.11
                  }s forwards`,
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>

          {/* Animated Drawn Calligraphic Flourish Underline */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 26"
            className="mx-auto mt-1 h-6 w-full max-w-[400px] overflow-visible"
            fill="none"
          >
            <path
              d="M12 16 C 95 6, 195 22, 315 10 C 355 6, 385 9, 408 13"
              stroke="url(#inkSignatureGrad)"
              strokeWidth="1.7"
              strokeLinecap="round"
              pathLength="1"
              className="animate-write-flourish"
            />
            <defs>
              <linearGradient id="inkSignatureGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: 'var(--ink-stop-1)', stopOpacity: 0.25 }} />
                <stop offset="45%" style={{ stopColor: 'var(--ink-stop-2)' }} />
                <stop offset="80%" style={{ stopColor: 'var(--ink-stop-3)' }} />
                <stop offset="100%" style={{ stopColor: 'var(--ink-stop-4)', stopOpacity: 0.3 }} />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Novel Subtitle Fade In */}
        <p
          className="mt-3 font-serif text-lg italic tracking-wide text-[var(--accent-soft)] opacity-0 md:text-xl"
          style={{ animation: 'fadeSlideUp 0.7s ease-out 1.85s forwards' }}
        >
          Author of Humsafar-e-La Taqdeer
        </p>
      </div>

      {/* Discreet Skip Action */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-8 right-8 rounded-sm border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
      >
        Skip
      </button>
    </div>
  );
}
