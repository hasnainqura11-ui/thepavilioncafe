import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { UI_COPY } from '../data/translations';
import { CustomerReview, Language } from '../types/cafe';

interface ReviewsSectionProps {
  lang: Language;
  reviews: CustomerReview[];
  onAddReview: (review: Omit<CustomerReview, 'id' | 'date'>) => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  lang,
  reviews,
  onAddReview,
}) => {
  const copy = UI_COPY[lang].reviewsSection;
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('Phase II Cantt, Gujranwala');
  const [category, setCategory] = useState('Coffee & Shakes');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;
    onAddReview({
      author: author.trim(),
      location: location.trim() || 'Gujranwala Cantt',
      rating,
      category,
      comment: comment.trim(),
      verifiedGuest: true,
    });
    setAuthor('');
    setComment('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section id="reviews-section" className="bg-[#EAD4B2] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#6B4A31] mb-1">{copy.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3A1B0D]">
              {copy.title}
            </h2>
            <p className="text-sm text-[#593A23] mt-1">{copy.verifiedStats}</p>
          </div>

          <div className="flex items-center gap-3 text-sm font-semibold text-[#3A1B0D] tabular-nums">
            <div className="flex items-center gap-1 text-[#A85B24]">
              {[1, 2, 3, 4].map((n) => (
                <Star key={n} className="w-4 h-4 fill-current" />
              ))}
              <Star className="w-4 h-4 fill-current opacity-40" />
            </div>
            <span>
              {CAFE_INFO.rating} / 5.0 · {CAFE_INFO.reviewCount + (reviews.length - 4)} Reviews
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Reviews Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reviews.slice(0, 6).map((rev) => (
              <article
                key={rev.id}
                className="rounded-2xl bg-[#F4E4C8] border border-[#C9A472]/50 p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-[#7A593E]">
                    <span>{rev.category}</span>
                    <span className="tabular-nums">{rev.date}</span>
                  </div>

                  <div className="flex items-center gap-0.5 text-[#9C4E1F]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < rev.rating ? 'fill-current' : 'opacity-25'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="text-sm text-[#2A1810] leading-relaxed">
                    “{rev.comment}”
                  </p>
                </div>

                <div className="pt-3 border-t border-[#C9A472]/35 text-xs">
                  <p className="font-semibold text-[#3A1B0D]">{rev.author}</p>
                  <p className="text-[#6B4A31]">{rev.location}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Dedicated Feedback Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 rounded-2xl bg-[#DFC49B] border border-[#C29B65]/60 p-6 space-y-4"
          >
            <h3 className="font-display text-2xl font-bold text-[#3A1B0D]">
              {copy.leaveReviewTitle}
            </h3>

            {submitted && (
              <p className="text-xs font-semibold text-[#354018] bg-[#6D7D3B]/20 px-3 py-2 rounded-lg">
                {lang === 'ur'
                  ? 'آپ کا ریویو شامل کر دیا گیا ہے، شکریہ!'
                  : 'Thank you — your review has been published.'}
              </p>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#4A2210] mb-1">
                {copy.yourName}
              </label>
              <input
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Saad Mahmood"
                className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3.5 py-2 text-sm text-[#2A1810] focus:outline-none focus:ring-2 focus:ring-[#8E481F]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#4A2210] mb-1">
                  {copy.yourNeighborhood}
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3 py-2 text-xs text-[#2A1810] focus:outline-none focus:ring-2 focus:ring-[#8E481F]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A2210] mb-1">
                  {copy.categoryLabel}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3 py-2 text-xs text-[#2A1810] focus:outline-none focus:ring-2 focus:ring-[#8E481F]"
                >
                  <option>Coffee & Shakes</option>
                  <option>Burgers & Loaded Fries</option>
                  <option>Biryani & Pulao</option>
                  <option>Outdoor Seating</option>
                  <option>Home Delivery</option>
                </select>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#4A2210] mb-1">
                Rating ({rating}/5)
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} stars`}
                    className="p-1 rounded hover:bg-[#EAD4B2]"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= rating
                          ? 'fill-[#9C4E1F] text-[#9C4E1F]'
                          : 'text-[#8E481F]/35'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <textarea
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={copy.commentPlaceholder}
                className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3.5 py-2 text-sm text-[#2A1810] focus:outline-none focus:ring-2 focus:ring-[#8E481F]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[#592B15] hover:bg-[#3A1B0D] text-[#FBF3E6] text-sm font-semibold transition-colors"
            >
              {copy.submitReview}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
