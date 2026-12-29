import { useEffect } from 'react';
import { X } from 'lucide-react';
import { PRIVACY_POLICY } from '../data/siteContent';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm md:p-6"
      onClick={onClose}
    >
      <div
        className="animate-zoom-in flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-5">
          <div>
            <h2
              id="privacy-policy-heading"
              className="font-serif text-3xl font-semibold text-[var(--text-primary)]"
            >
              Privacy Policy
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {PRIVACY_POLICY.lastUpdated}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy policy"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[var(--text-secondary)] transition-colors hover:bg-white/10 hover:text-[var(--text-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6 text-sm leading-[1.75] text-[var(--text-secondary)]">
          <p>{PRIVACY_POLICY.intro}</p>

          {PRIVACY_POLICY.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                {section.heading}
              </h3>
              <p className="mt-1.5">{section.body}</p>
              {section.list && (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[var(--text-secondary)]">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <p className="border-t border-[var(--border-subtle)] pt-4 font-serif text-base italic text-[var(--accent)]">
            {PRIVACY_POLICY.footer}
          </p>
        </div>
      </div>
    </div>
  );
}
