import { useEffect, useState, type FormEvent } from 'react';
import { MessageSquareQuote, Star, Trash2 } from 'lucide-react';
import { REVIEWS_COPY } from '../data/siteContent';
import { Reveal } from './Reveal';

interface ReaderReview {
  id: string;
  name: string;
  edition: 'Urdu Edition' | 'Roman Urdu Edition' | 'PDF Edition';
  rating: number;
  message: string;
  createdAt: string;
}

const STORAGE_KEY = 'rida_fatima_reader_reviews_v1';

export function ReviewsSection({ onNotify }: { onNotify: (msg: string) => void }) {
  const [reviews, setReviews] = useState<ReaderReview[]>([]);
  const [name, setName] = useState('');
  const [edition, setEdition] = useState<ReaderReview['edition']>('Urdu Edition');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setReviews(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const persist = (next: ReaderReview[]) => {
    setReviews(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMsg = message.trim();
    if (!trimmedName || !trimmedMsg) {
      setError('Please enter your name and your review message.');
      return;
    }
    setError('');
    const newReview: ReaderReview = {
      id: `${Date.now()}`,
      name: trimmedName,
      edition,
      rating,
      message: trimmedMsg,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    persist([newReview, ...reviews]);
    setName('');
    setMessage('');
    setRating(5);
    onNotify('Thank you for sharing your review.');
  };

  const handleDelete = (id: string) => {
    persist(reviews.filter((r) => r.id !== id));
    onNotify('Review removed from this browser.');
  };

  return (
    <section
      id="reviews"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-section-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <Reveal className="max-w-3xl">
          <p className="text-[13px] font-medium tracking-wide text-[var(--accent)]">
            Readers&apos; Reviews
          </p>
          <h2 className="mt-2 font-serif text-[clamp(2.2rem,4vw,3.25rem)] font-semibold leading-[1.1] text-[var(--text-primary)]">
            {REVIEWS_COPY.subheading}
          </h2>
          <div className="mt-4 space-y-1.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {REVIEWS_COPY.lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Reader Review Display Column */}
          <Reveal className="lg:col-span-7">
            {reviews.length === 0 ? (
              <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-sm border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)] p-8 text-center">
                <MessageSquareQuote
                  className="h-8 w-8 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  Share Your Connection With the Story
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
                  Have you read Humsafar-e-La Taqdeer? Be the first to leave your
                  honest thoughts here, or share them directly with Rida Fatima on
                  Instagram at @Ridafatima_author.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {reviews.map((review) => (
                  <article
                    key={review.id}
                    className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                          {review.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                          {review.edition}
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          {review.createdAt}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div
                          className="flex items-center gap-0.5"
                          aria-label={`${review.rating} out of 5 stars`}
                        >
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-3.5 w-3.5 ${
                                star <= review.rating
                                  ? 'fill-[var(--accent)] text-[var(--accent)]'
                                  : 'text-white/20'
                              }`}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove review by ${review.name}`}
                          onClick={() => handleDelete(review.id)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[var(--text-muted)] transition-colors hover:bg-white/10 hover:text-[var(--text-primary)]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-4 font-serif text-lg italic leading-relaxed text-[var(--text-primary)]">
                      “{review.message}”
                    </p>
                  </article>
                ))}
              </div>
            )}
          </Reveal>

          {/* Leave a Review Form */}
          <Reveal delayMs={90} className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7"
            >
              <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                Write a Reader Note
              </h3>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Notes are saved locally in this browser for you to preview.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="review-name"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--bg-input)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="review-edition"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Edition Read
                    </label>
                    <select
                      id="review-edition"
                      value={edition}
                      onChange={(e) =>
                        setEdition(e.target.value as ReaderReview['edition'])
                      }
                      className="mt-1.5 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                    >
                      <option value="Urdu Edition">Urdu Edition</option>
                      <option value="Roman Urdu Edition">Roman Urdu Edition</option>
                      <option value="PDF Edition">PDF Edition</option>
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[var(--text-secondary)]">
                      Rating
                    </span>
                    <div className="mt-2 flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                          onClick={() => setRating(star)}
                          className="p-0.5 transition-transform hover:scale-110"
                        >
                          <Star
                            className={`h-5 w-5 ${
                              star <= rating
                                ? 'fill-[var(--accent)] text-[var(--accent)]'
                                : 'text-white/25'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-message"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Your Thoughts
                  </label>
                  <textarea
                    id="review-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share how Humsafar-e-La Taqdeer made you feel..."
                    className="mt-1.5 w-full resize-none rounded-sm border border-[var(--border-strong)] bg-[var(--bg-input)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-[var(--error-text)]">{error}</p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[var(--cta-bg)] px-6 py-2.5 text-sm font-semibold text-[var(--cta-text)] transition-colors duration-200 hover:bg-[var(--cta-hover)]"
                >
                  Save Review Note
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
