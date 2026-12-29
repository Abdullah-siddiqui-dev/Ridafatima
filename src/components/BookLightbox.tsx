import { useEffect, useState } from 'react';
import { Columns2, X } from 'lucide-react';
import { ASSETS, type BookEdition } from '../data/siteContent';

interface BookLightboxProps {
  editionId: BookEdition['id'] | null;
  onClose: () => void;
}

export function BookLightbox({ editionId, onClose }: BookLightboxProps) {
  const [compareMode, setCompareMode] = useState(false);

  useEffect(() => {
    if (!editionId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [editionId, onClose]);

  if (!editionId) return null;

  const isUrdu = editionId === 'urdu';
  const activeSrc = isUrdu ? ASSETS.coverUrdu : ASSETS.coverRomanUrdu;
  const activeTitle = isUrdu
    ? 'Urdu Edition Cover'
    : editionId === 'pdf'
      ? 'Digital PDF Edition Cover'
      : 'Roman Urdu Edition Cover';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Inspect book cover artwork"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
    >
      <div
        className="animate-zoom-in relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Controls */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-5 py-3.5">
          <div>
            <p className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              {compareMode ? 'Compare Both Covers' : activeTitle}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              Humsafar-e-La Taqdeer · Rida Fatima
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCompareMode((c) => !c)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-white/10"
            >
              <Columns2 className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              {compareMode ? 'Single View' : 'Compare Both'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close cover viewer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[var(--text-secondary)] transition-colors hover:bg-white/10 hover:text-[var(--text-primary)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Cover Display Area */}
        <div className="flex-1 overflow-auto bg-[var(--bg-deep)] p-6 md:p-8">
          {compareMode ? (
            <div className="grid gap-6 sm:grid-cols-2">
              <figure className="flex flex-col items-center">
                <img
                  src={ASSETS.coverUrdu}
                  alt="Humsafar-e-La Taqdeer Urdu Edition Cover"
                  referrerPolicy="no-referrer"
                  className="max-h-[64vh] w-auto rounded-sm shadow-2xl"
                />
                <figcaption className="mt-3 text-xs text-[var(--text-secondary)]">
                  Urdu Edition
                </figcaption>
              </figure>
              <figure className="flex flex-col items-center">
                <img
                  src={ASSETS.coverRomanUrdu}
                  alt="Humsafar-e-La Taqdeer Roman Urdu Edition Cover"
                  referrerPolicy="no-referrer"
                  className="max-h-[64vh] w-auto rounded-sm shadow-2xl"
                />
                <figcaption className="mt-3 text-xs text-[var(--text-secondary)]">
                  Roman Urdu &amp; PDF Edition
                </figcaption>
              </figure>
            </div>
          ) : (
            <div className="flex justify-center">
              <img
                src={activeSrc}
                alt={activeTitle}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto rounded-sm shadow-2xl"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
