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

const ROW_ANIMATION_CLASSES: readonly [string, string] = [
  'reviews-row-ltr', // Row 1: Left -> Right
  'reviews-row-rtl', // Row 2: Right -> Left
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
      className="w-[256px] h-[256px] min-[390px]:w-[266px] min-[390px]:h-[266px] sm:w-[348px] sm:h-[348px] aspect-square shrink-0 rounded-[20px] min-[390px]:rounded-[22px] sm:rounded-[26px] bg-[#FAFAFA] hover:bg-white border border-zinc-200/90 hover:border-zinc-300 p-3.5 min-[390px]:p-4 sm:p-6 flex flex-col justify-between text-left shadow-[0_8px_24px_-12px_rgba(9,9,11,0.06)] transition-colors duration-200 cursor-default overflow-hidden select-none"
    >
      <div className="flex flex-col flex-1 min-h-0">
        {/* Top Header: Left = Industry Label | Right = Existing Rating/Verified Element */}
        <div className="h-5 sm:h-7 flex items-center justify-between gap-2 sm:gap-3 shrink-0">
          <span
            data-card-industry="true"
            className="inline-flex items-center px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-emerald-50/85 border border-emerald-200/85 font-mono text-[9.5px] min-[390px]:text-[10px] sm:text-[11px] font-semibold text-emerald-800 truncate"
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
                    className={`w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 ${
                      i < filledStars
                        ? 'fill-amber-400 text-amber-400'
                        : 'fill-zinc-200 text-zinc-200'
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] sm:text-[11.5px] font-bold text-[#09090B] ml-0.5 tabular-nums">
                {review.rating!.toFixed(1)}
              </span>
            </div>
          ) : (
            <span className="inline-flex items-center gap-1 font-mono text-[10px] sm:text-[11px] font-semibold text-emerald-700 shrink-0">
              <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-600" />
              <span>Verified</span>
            </span>
          )}
        </div>

        {/* Middle Section: Complete Balanced Review Text (Vertically Balanced, No Clipping/Ellipsis) */}
        <div
          data-review-text-box="true"
          className="mt-2.5 sm:mt-4 flex-1 min-h-0 flex items-center"
        >
          <p className="font-sans text-[11px] min-[390px]:text-[11.5px] sm:text-[14.5px] leading-[1.44] min-[390px]:leading-[1.46] sm:leading-[1.58] text-zinc-700">
            “{review.quote}”
          </p>
        </div>
      </div>

      {/* Bottom Reviewer Row: Avatar + Verified Client + Service Category Directly Underneath */}
      <div className="mt-2.5 pt-2.5 sm:mt-4 sm:pt-3.5 border-t border-zinc-200/80 flex items-center gap-2.5 sm:gap-3.5 shrink-0 min-w-0">
        <img
          src={review.avatarUrl}
          alt={
            review.isPlaceholderAvatar
              ? ''
              : `${review.clientName} profile photo`
          }
          aria-hidden={review.isPlaceholderAvatar ? true : undefined}
          width={44}
          height={44}
          loading="lazy"
          decoding="async"
          className="w-8 h-8 sm:w-11 sm:h-11 rounded-full object-cover object-[50%_20%] border border-zinc-200/90 bg-zinc-100 shrink-0 select-none"
        />

        <div className="min-w-0 flex-1">
          <div
            data-reviewer-name="true"
            className="font-display font-bold text-[11.5px] min-[390px]:text-xs sm:text-[15px] text-[#09090B] truncate leading-tight"
          >
            {review.clientName}
          </div>
          <div
            data-reviewer-service="true"
            className="text-[10px] min-[390px]:text-[10.5px] sm:text-xs text-zinc-500 font-medium truncate mt-0.5 leading-tight"
          >
            {review.serviceCategory}
          </div>
        </div>

        <span
          data-review-platform={review.platform}
          title={
            review.platform === 'fiverr'
              ? 'Verified Fiverr Review'
              : review.platform === 'upwork'
                ? 'Verified Upwork Review'
                : 'Verified Google Review'
          }
          className="inline-flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white ring-1 ring-zinc-200/80 shrink-0 overflow-hidden"
        >
          {review.platform === 'google' ? (
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 sm:w-5 sm:h-5 select-none"
              role="img"
              aria-label="Google"
            >
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
          ) : (
            <img
              src={
                review.platform === 'fiverr'
                  ? '/assets/icons/fiverr-round.webp'
                  : '/assets/icons/upwork-round.webp'
              }
              alt={review.platform === 'fiverr' ? 'Fiverr' : 'Upwork'}
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className={
                review.platform === 'upwork'
                  ? 'w-[88%] h-[88%] object-contain rounded-full select-none'
                  : 'w-full h-full object-contain rounded-full select-none'
              }
            />
          )}
        </span>
      </div>
    </article>
  );
};

interface ReviewMarqueeRowProps {
  reviews: Testimonial[];
  rowNumber: 1 | 2;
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
            Trusted by businesses and agencies for smarter advertising,
            measurable growth, and reliable tracking. Explore{' '}
            {OFFICIAL_CREDENTIALS.fiverrReviewsLabel} and a{' '}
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
        className={`relative z-10 ${EDGE_FADE_CONTAINER_CLASS} space-y-3.5 sm:space-y-5 overflow-hidden`}
      >
        {TESTIMONIAL_ROWS.map((rowReviews, idx) => {
          const rowNum = (idx + 1) as 1 | 2;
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
                  Get the Same Hands-On Focus for Your Ad Accounts
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 mt-1 max-w-2xl leading-relaxed">
                  Work directly with Zahidul Islam ({OFFICIAL_CREDENTIALS.freelancerStatus} ·{' '}
                  {OFFICIAL_CREDENTIALS.completedOrdersLabel}) - delivering
                  disciplined Google &amp; Meta Ads management, accurate GA4/GTM
                  tracking, and clear reporting.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                trackCtaClick({
                  ctaText: 'Schedule a Strategy Call',
                  ctaLocation: 'testimonials_section',
                });
                onOpenBooking?.();
              }}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#09090B] hover:bg-zinc-800 text-white font-display font-bold text-xs sm:text-sm transition-all duration-200 motion-safe:hover:-translate-y-0.5 cursor-pointer shrink-0 shadow-sm w-full sm:w-auto"
            >
              <span>Schedule a Strategy Call</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default TestimonialsSection;
