import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Copy,
  Instagram,
  Mail,
  MessageSquareHeart,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { SITE_CONTACT } from '../data/siteContent';

interface ChatMessage {
  id: string;
  sender: 'author' | 'reader';
  text: string;
  timestamp: string;
}

const STORAGE_KEY = 'rida_fatima_personal_note_chat_v1';

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome-1',
    sender: 'author',
    text: 'Welcome! Would you like a personalized message, dedication, or name written inside your signed copy of Humsafar-e-La Taqdeer?',
    timestamp: 'Note Desk',
  },
  {
    id: 'welcome-2',
    sender: 'author',
    text: 'Type the exact name, occasion, or custom line you want written below. Once ready, copy it for WhatsApp/the Order Form or send it directly by email.',
    timestamp: 'Note Desk',
  },
];

const QUICK_PROMPTS = [
  'For my best friend: ',
  'Birthday gift for ',
  'Please write my name: ',
  'Just signature + short dua',
];

function nowTime() {
  return new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

interface PersonalNoteChatProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSyncNote: (noteText: string) => void;
  onNotify: (message: string) => void;
}

export function PersonalNoteChat({
  open,
  onOpenChange,
  onSyncNote,
  onNotify,
}: PersonalNoteChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [readerName, setReaderName] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.messages) && parsed.messages.length > 0) {
          setMessages(parsed.messages);
        }
        if (typeof parsed.readerName === 'string') {
          setReaderName(parsed.readerName);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ messages, readerName })
      );
    } catch {
      // Ignore storage write errors
    }
  }, [messages, readerName]);

  useEffect(() => {
    if (!open) return;
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 120);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, messages.length, onOpenChange]);

  const readerMessages = messages.filter((m) => m.sender === 'reader');

  const formattedNote = [
    'Personalized Note Request — Humsafar-e-La Taqdeer',
    readerName.trim() ? `From / For: ${readerName.trim()}` : null,
    'Message requested:',
    ...readerMessages.map((m) => `- ${m.text}`),
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoHref = `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(
    'Personalized Note Request — Humsafar-e-La Taqdeer'
  )}&body=${encodeURIComponent(formattedNote)}`;

  const handleSend = (e?: FormEvent) => {
    e?.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `r-${Date.now()}`,
      sender: 'reader',
      text: trimmed,
      timestamp: nowTime(),
    };

    const replyMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      sender: 'author',
      text: 'Added to your Order Form below! Click "Add to Form" to jump down, copy it for WhatsApp, or send it straight by Email.',
      timestamp: nowTime(),
    };

    const nextMessages = [...messages, userMsg, replyMsg];
    setMessages(nextMessages);
    setInput('');
    const noteLines = nextMessages
      .filter((m) => m.sender === 'reader')
      .map((m) => m.text)
      .join('\n');
    onSyncNote(
      readerName.trim() ? `For ${readerName.trim()}: ${noteLines}` : noteLines
    );
  };

  const handleCopyNote = async () => {
    if (readerMessages.length === 0) return;
    try {
      await navigator.clipboard.writeText(formattedNote);
      onNotify('Personalized note copied.');
    } catch {
      onNotify('Could not copy the note.');
    }
  };

  const handleReset = () => {
    setMessages(INITIAL_MESSAGES);
    setInput('');
    onSyncNote('');
    onNotify('Note chat cleared.');
  };

  return (
    <>
      {/* Floating Chat Launcher (compact for mobile sticky cap) */}
      {!open && (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label="Open personalized message chat"
          className="fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2.5 whitespace-nowrap rounded-sm border border-[var(--border-accent)] bg-[var(--cta-bg)] px-4 text-xs font-semibold text-[var(--cta-text)] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--cta-hover)] sm:px-5 sm:text-[13px]"
        >
          <MessageSquareHeart className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Personal Note</span>
        </button>
      )}

      {/* Personalized Note Request Chat Panel */}
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Request a personalized message"
          className="animate-zoom-in fixed bottom-4 right-4 z-50 flex h-[min(580px,calc(100vh-2rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-sm border border-[var(--border-accent-soft)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[0_24px_70px_-14px_rgba(0,0,0,0.85)]"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-deep)] px-4 py-3.5">
            <div className="min-w-0">
              <p className="truncate font-serif text-xl font-semibold leading-tight text-[var(--text-primary)]">
                Personalized Note Chat
              </p>
              <p className="truncate text-[11px] text-[var(--accent)]">
                Custom dedication for your book copy
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {readerMessages.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Clear chat messages"
                  title="Clear chat"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[var(--text-muted)] transition-colors hover:bg-white/10 hover:text-[var(--text-primary)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close personalized message chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[var(--text-secondary)] transition-colors hover:bg-white/10 hover:text-[var(--text-primary)]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {/* Optional Recipient Name Bar */}
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)] px-4 py-2.5">
            <label htmlFor="note-recipient-name" className="sr-only">
              Name for the book note
            </label>
            <input
              id="note-recipient-name"
              type="text"
              value={readerName}
              onChange={(e) => setReaderName(e.target.value)}
              placeholder="Your name or recipient's name (optional)"
              className="w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-1.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          {/* Messages Thread */}
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((msg) => {
              const isReader = msg.sender === 'reader';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    isReader ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-sm px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      isReader
                        ? 'bg-[var(--cta-bg)] font-medium text-[var(--cta-text)]'
                        : 'border border-[var(--border-subtle)] bg-[var(--bg-section-alt)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  </div>
                  <span className="mt-1 px-0.5 text-[10px] text-[var(--text-faint)]">
                    {isReader ? 'You' : msg.timestamp}
                    {isReader ? ` · ${msg.timestamp}` : ''}
                  </span>
                </div>
              );
            })}
            <div ref={endRef} />
          </div>

          {/* Send Note Actions Bar (appears once reader writes a note) */}
          {readerMessages.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--border-subtle)] bg-[var(--bg-section-alt)] px-3.5 py-2.5">
              <button
                type="button"
                onClick={handleCopyNote}
                className="inline-flex min-h-[32px] items-center gap-1 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-card)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
              >
                <Copy className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                Copy Note
              </button>
              <a
                href={mailtoHref}
                className="inline-flex min-h-[32px] items-center gap-1 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-card)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
              >
                <Mail className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                Email
              </a>
              <a
                href={SITE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[32px] items-center gap-1 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-card)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
              >
                <Instagram className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                Instagram
              </a>
              <a
                href="#order-form"
                onClick={() => onOpenChange(false)}
                className="inline-flex min-h-[32px] items-center gap-1 rounded-sm bg-[var(--cta-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--cta-text)] transition-colors hover:bg-[var(--cta-hover)]"
              >
                Add to Form
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          )}

          {/* Quick Prompt Starters */}
          {readerMessages.length === 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] bg-[var(--bg-section-alt)] px-3.5 py-2">
              {QUICK_PROMPTS.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  onClick={() => {
                    setInput(starter);
                    inputRef.current?.focus();
                  }}
                  className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                >
                  {starter.replace(/:\s*$/, '')}
                </button>
              ))}
            </div>
          )}

          {/* Composer Input */}
          <form
            onSubmit={handleSend}
            className="flex items-end gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-deep)] p-3"
          >
            <label htmlFor="personal-note-input" className="sr-only">
              Write your personalized message
            </label>
            <textarea
              ref={inputRef}
              id="personal-note-input"
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Write your personalized message..."
              className="flex-1 resize-none rounded-sm border border-[var(--border-strong)] bg-[var(--bg-input)] px-3 py-2 text-xs leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={!input.trim()}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[var(--cta-bg)] text-[var(--cta-text)] transition-colors hover:bg-[var(--cta-hover)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
