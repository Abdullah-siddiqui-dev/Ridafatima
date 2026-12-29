import { useCallback, useEffect, useState } from 'react';
import { AboutNovelSection } from './components/AboutNovelSection';
import { AuthorSection } from './components/AuthorSection';
import { BookLightbox } from './components/BookLightbox';
import { ContactFooter, type SiteTheme } from './components/ContactFooter';
import { EditionsSection } from './components/EditionsSection';
import { FaqSection } from './components/FaqSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OrderFormSection } from './components/OrderFormSection';
import { OrderGuideSection } from './components/OrderGuideSection';
import { PersonalNoteChat } from './components/PersonalNoteChat';
import { PrivacyModal } from './components/PrivacyModal';
import { ReviewsSection } from './components/ReviewsSection';
import { SignatureIntro } from './components/SignatureIntro';
import type { BookEdition } from './data/siteContent';

const THEME_STORAGE_KEY = 'rida_fatima_theme_v1';

export default function App() {
  const [theme, setTheme] = useState<SiteTheme>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'maroon' ? 'maroon' : 'navy';
    } catch {
      return 'navy';
    }
  });
  const [introKey, setIntroKey] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [heroCover, setHeroCover] = useState<'urdu' | 'roman-urdu'>('urdu');
  const [inspectEdition, setInspectEdition] = useState<BookEdition['id'] | null>(
    null
  );
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [personalNote, setPersonalNote] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (theme === 'maroon') {
      document.documentElement.setAttribute('data-theme', 'maroon');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  const handleChangeTheme = useCallback((next: SiteTheme) => {
    setTheme(next);
    setToast(
      next === 'navy'
        ? 'Switched to Midnight Navy & Gold.'
        : 'Switched to Dark Maroon.'
    );
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {showIntro && (
        <SignatureIntro key={introKey} onComplete={handleIntroComplete} />
      )}

      <Header />

      <main>
        <Hero
          selectedCover={heroCover}
          onSelectCover={setHeroCover}
          onInspectCover={setInspectEdition}
        />
        <AboutNovelSection />
        <EditionsSection onInspectCover={setInspectEdition} />
        <OrderFormSection
          personalNote={personalNote}
          onPersonalNoteChange={setPersonalNote}
          onOpenChat={() => setChatOpen(true)}
          onNotify={notify}
        />
        <OrderGuideSection />
        <AuthorSection />
        <FaqSection />
        <ReviewsSection onNotify={notify} />
      </main>

      <ContactFooter
        theme={theme}
        onChangeTheme={handleChangeTheme}
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onReplayIntro={handleReplayIntro}
        onNotify={notify}
      />

      <BookLightbox
        editionId={inspectEdition}
        onClose={() => setInspectEdition(null)}
      />

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />

      <PersonalNoteChat
        open={chatOpen}
        onOpenChange={setChatOpen}
        onSyncNote={setPersonalNote}
        onNotify={notify}
      />

      {/* Subtle Toast Confirmation (left side so it never overlaps the chat button) */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-up fixed bottom-6 left-6 z-50 rounded-sm bg-[var(--toast-bg)] px-5 py-3 text-xs font-semibold text-[var(--toast-text)] shadow-2xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
