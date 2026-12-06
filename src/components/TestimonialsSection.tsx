import React from 'react';
import { motion } from 'motion/react';
import {
  TESTIMONIAL_ROWS,
  type Testimonial,
} from '../data/testimonials';
import { trackCtaClick } from '../utils/tracking';
import {
  Star,
  ShieldCheck,
  ArrowRight,
  Award,
} from 'lucide-react';
import {
  EDGE_FADE_MASK_STYLE,
  EDGE_FADE_CONTAINER_CLASS,
} from '../utils/edgeFade';
import { OFFICIAL_CREDENTIALS } from '../data/credentials';

interface TestimonialsSectionProps {
  onOpenBooking?: () => void;
  showCtaBanner?: boolean;
}

const ROW_ANIMATION_CLASSES: readonly [string, string, string] = [
  'reviews-row-ltr', // Row 1: Left -> Right
  'reviews-row-rtl', // Row 2: Right -> Left
  'reviews-row-ltr', // Row 3: Left -> Right
];

interface TestimonialCardProps {
  review: Testimonial;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ review }) => {
  const hasNumericRating = typeof review.rating === 'number';
  const filledStars = hasNumericRating
    ? Math.max(0, Math.min(5, Math.round(review.rating!)))
    : 0;

  return (
    <article
      data-testimonial-card="true"
      className="w-[312px] min-[390px]:w-[336px] sm:w-[480px] h-[496px] sm:h-[468px] shrink-0 rounded-[22px] sm:rounded-[24px] bg-[#FAFAFA] hover:bg-white border border-zinc-200/90 hover:border-zinc-300 p-4 sm:p-6 flex flex-col justify-between text-left shadow-[0_8px_24px_-12px_rgba(9,9,11,0.06)] transition-colors duration-200 cursor-default overflow-hidden select-none"
    >
      <div className="flex flex-col flex-1 min-h-0">
        {/* Top Header: Left = Industry Label | Right = Existing Rating/Verified Element */}
        <div className="h-6 flex items-center justify-between gap-2.5 shrink-0">
          <span
            data-card-industry="true"
            className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50/85 border border-emerald-200/85 font-mono text-[10.5px] sm:text-[11px] font-semibold text-emerald-800 truncate"
          >
            {review.industryLabel}
          </span>

          {hasNumericRating ? (
            <div className="flex items-center gap-1 text-amber-500 shrink-0">
              <div
                className="flex items-center gap-0.5"
                aria-label={`${review.rating!.toFixed(1)} out of 5 stars`}
              >
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${
                      i < filledStars
                        ? 'fill-amber-400 text-amber-400'
                        : 'fill-zinc-200 text-zinc-200'
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-[10.5px] sm:text-[11px] font-bold text-[#09090B] ml-0.5 tabular-nums">
                {review.rating!.toFixed(1)}
              </span>
            </div>
          ) : (
            <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold text-emerald-700 shrink-0">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Verified</span>
            </span>
          )}
        </div>

        {/* Complete Genuine Client Review Text (No truncation or ellipses) */}
        <div
          data-review-text-box="true"
          className="mt-3 sm:mt-3.5 flex-1 min-h-0"
        >
          <p className="font-sans text-[12px] sm:text-[13.5px] leading-[1.54] sm:leading-[1.58] text-zinc-700">
            “{review.quote}”
          </p>
        </div>
      </div>

      {/* Bottom Reviewer Row: Avatar + Reviewer Name + Supported Service Category Directly Underneath */}
      <div className="mt-3 sm:mt-4 pt-3 sm:pt-3.5 border-t border-zinc-200/80 h-[3.1rem] sm:h-[3.4rem] flex items-center gap-3 shrink-0 min-w-0">
        <img
          src={review.avatarUrl}
          alt={
            review.isPlaceholderAvatar
              ? ''
              : `${review.clientName} profile photo`
          }
          aria-hidden={review.isPlaceholderAvatar ? true : undefined}
          width={40}
          height={40}
          loading="lazy"
          decoding="async"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-zinc-200/90 bg-zinc-100 shrink-0 select-none"
        />

        <div className="min-w-0 flex-1">
          <div
            data-reviewer-name="true"
            className="font-display font-bold text-xs sm:text-sm text-[#09090B] truncate leading-tight"
          >
            {review.clientName}
          </div>
          {review.serviceCategory && (
            <div
              data-reviewer-service="true"
              className="text-[11px] sm:text-xs text-zinc-500 font-medium truncate mt-0.5 leading-tight"
            >
              {review.serviceCategory}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

interface ReviewMarqueeRowProps {
  reviews: Testimonial[];
  rowNumber: 1 | 2 | 3;
  animationClass: string;
}

const ReviewMarqueeRow: React.FC<ReviewMarqueeRowProps> = ({
  reviews,
  rowNumber,
  animationClass,
}) => (
  <div
    data-reviews-row={rowNumber}
    className="reviews-row py-1 sm:py-1.5"
    style={EDGE_FADE_MASK_STYLE}
  >
    <div
      data-reviews-row-track={rowNumber}
      className={`reviews-row-track ${animationClass}`}
    >
      {/* Primary Half (50% of track width) */}
      <div className="flex shrink-0 items-stretch gap-3.5 sm:gap-5 pr-3.5 sm:pr-5">
        {reviews.map((review) => (
          <TestimonialCard key={review.id} review={review} />
        ))}
      </div>

      {/* Seamless Loop Duplicate Half (exact 50% width match, hidden from assistive tech & reduced-motion) */}
      <div
        aria-hidden="true"
        className="reviews-duplicate-group flex shrink-0 items-stretch gap-3.5 sm:gap-5 pr-3.5 sm:pr-5"
      >
        {reviews.map((review) => (
          <TestimonialCard key={`dup-${review.id}`} review={review} />
        ))}
      </div>
    </div>
  </div>
);

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  onOpenBooking,
  showCtaBanner = true,
}) => {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-section-heading"
      className="relative isolate scroll-mt-20 overflow-hidden border-b border-zinc-200/80 bg-white text-[#09090B] py-16 sm:py-20 lg:py-24"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ===================================================================
            1. EDITORIAL SECTION HEADER
        =================================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-10 sm:mb-12 max-w-3xl text-center"
        >
          <span className="dm-pill-light mb-4">
            Verified Client Feedback
          </span>

          <h2
            id="reviews-section-heading"
            className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.5rem] text-[#09090B] tracking-[-0.03em] leading-[1.08]"
          >
            Trusted by Founders &amp;{' '}
            <span className="font-serif italic font-normal text-[#09090B] block sm:inline">
              Marketing Teams.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-zinc-600">
            Unedited feedback from business owners, agencies, and marketing
            teams across eCommerce, automotive, home services, and local
            businesses—backed by {OFFICIAL_CREDENTIALS.fiverrReviewsLabel} and a{' '}
            {OFFICIAL_CREDENTIALS.upworkJssCompact}.
          </p>
        </motion.div>
      </div>

      {/* ===================================================================
          2. THREE-ROW ALTERNATING HORIZONTAL MARQUEE
             - Row 1: Left -> Right
             - Row 2: Right -> Left
             - Row 3: Left -> Right
             All cards share exact identical width and height on desktop & mobile.
      =================================================================== */}
      <div
        data-testid="testimonials-three-row-marquee"
        className={`relative z-10 ${EDGE_FADE_CONTAINER_CLASS} space-y-3 sm:space-y-4 overflow-hidden`}
      >
        {TESTIMONIAL_ROWS.map((rowReviews, idx) => {
          const rowNum = (idx + 1) as 1 | 2 | 3;
          return (
            <ReviewMarqueeRow
              key={rowNum}
              reviews={rowReviews}
              rowNumber={rowNum}
              animationClass={ROW_ANIMATION_CLASSES[idx]}
            />
          );
        })}
      </div>

      {/* ===================================================================
          3. SERVICE-MATCHED CONSULTATION CTA BAR
      =================================================================== */}
      {showCtaBanner && (
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-12">
          <div className="rounded-[24px] bg-[#FAFAFA] border border-zinc-200/90 p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="w-12 h-12 rounded-2xl bg-white border border-zinc-200/90 flex items-center justify-center text-emerald-600 shrink-0 hidden sm:flex shadow-2xs">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base sm:text-lg text-[#09090B]">
                  Ready to Scale Your Business with a Proven Ads Expert?
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 mt-1 max-w-2xl leading-relaxed">
                  Work directly with Zahidul Islam ({OFFICIAL_CREDENTIALS.freelancerStatus} ·{' '}
                  {OFFICIAL_CREDENTIALS.completedOrdersLabel})—trusted for
                  performance-driven advertising, reliable tracking, and
                  transparent campaign management.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                trackCtaClick({
                  ctaText: 'Book Free Strategy Call',
                  ctaLocation: 'testimonials_section',
                });
                onOpenBooking?.();
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#09090B] hover:bg-zinc-800 text-white font-display font-bold text-xs sm:text-sm transition-all cursor-pointer shrink-0 shadow-sm w-full sm:w-auto"
            >
              <span>Book Free Strategy Call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default TestimonialsSection;
