import React from 'react';
import { trackCtaClick } from '../utils/tracking';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Star,
} from 'lucide-react';
import { OFFICIAL_CREDENTIALS } from '../data/credentials';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreWork: () => void;
  profileConfig?: HeroProfileConfig;
}

export interface HeroProfileMetric {
  label: string;
  value: string;
}

export interface HeroProfileConfig {
  name: string;
  title: string;
  metrics: HeroProfileMetric[];
}

export const HERO_PROFILE_CONFIG: HeroProfileConfig = {
  name: OFFICIAL_CREDENTIALS.brandName,
  title: 'Performance & Analytics Specialist',
  metrics: [
    {
      label: 'Upwork Job Success Score',
      value: OFFICIAL_CREDENTIALS.upworkJssShort,
    },
    {
      label: 'Fiverr 5-Star Reviews',
      value: OFFICIAL_CREDENTIALS.fiverrReviewsShort,
    },
    {
      label: 'Orders Completed',
      value: OFFICIAL_CREDENTIALS.completedOrdersShort,
    },
  ],
};

export const Hero: React.FC<HeroProps> = ({
  onOpenBooking,
  onExploreWork,
}) => {
  return (
    <section className="relative pt-24 sm:pt-28 md:pt-32 lg:pt-32 pb-16 sm:pb-20 lg:pb-24 overflow-hidden bg-[#06070B] text-white border-b border-white/[0.07]">
      {/* 1. ARCHITECTURAL DOT-MATRIX TEXTURE & TOP RADIAL ATMOSPHERE */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-matrix-dark opacity-75 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_35%,#000_35%,transparent_85%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 w-[980px] h-[500px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.15)_0%,rgba(132,204,22,0.09)_42%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ===================================================================
            CENTERED EDITORIAL HERO HEADER
        =================================================================== */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl mx-auto text-center flex flex-col items-center"
        >
          {/* Top Marketplace Rating Badge Lockup (Fiverr + Upwork + Google 5.0★) */}
          <div className="inline-flex flex-col items-center gap-2 mb-5">
            <div className="flex items-center -space-x-2">
              {/* 1. Fiverr — top/front */}
              <span
                title={`Top Rated on Fiverr - ${OFFICIAL_CREDENTIALS.fiverrReviewsLabel}`}
                className="relative z-30 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-black/20 flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.28)] overflow-hidden"
              >
                <img
                  src="/assets/icons/fiverr-round.webp"
                  alt="Fiverr"
                  width={32}
                  height={32}
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-contain rounded-full"
                />
              </span>

              {/* 2. Upwork — middle */}
              <span
                title={`Top Rated on Upwork - ${OFFICIAL_CREDENTIALS.upworkJssCompact}`}
                className="relative z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-black/20 flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.28)] overflow-hidden"
              >
                <img
                  src="/assets/icons/upwork-round.webp"
                  alt="Upwork"
                  width={28}
                  height={28}
                  decoding="async"
                  fetchPriority="high"
                  className="w-[88%] h-[88%] object-contain rounded-full"
                />
              </span>

              {/* 3. Google — bottom/back */}
              <span
                title="Google Ads & Analytics Specialist"
                className="relative z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-black/20 flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.28)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5"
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
              </span>
            </div>

            <div className="flex flex-col items-center justify-center gap-1.5 text-center">
              <div className="flex items-center justify-center gap-1.5 text-sm sm:text-base font-bold text-white">
                <span>{OFFICIAL_CREDENTIALS.fiverrRating}</span>
                <div
                  className="flex items-center gap-0.5 text-amber-400"
                  aria-label="5 out of 5 stars"
                >
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>

              <p className="text-xs sm:text-[13px] font-mono text-zinc-400 leading-snug">
                {OFFICIAL_CREDENTIALS.fiverrReviewsLabel} · {OFFICIAL_CREDENTIALS.upworkJssShort} Upwork JSS
              </p>
            </div>
          </div>

          {/* Personal Brand Eyebrow */}
          <p className="text-sm sm:text-base md:text-lg font-medium text-zinc-200 tracking-tight mb-3">
            Zahidul Islam - Google Ads, Meta Ads &amp; Conversion Tracking Specialist
          </p>

          {/* Monumental H1 Headline with Playfair Display Italic & Inline Platform Icon Cluster */}
          <h1 className="font-display font-bold text-[2.15rem] min-[375px]:text-[2.45rem] sm:text-[3.75rem] md:text-[4.5rem] lg:text-[5.25rem] text-white tracking-[-0.03em] leading-[1.06] max-w-4xl mx-auto">
            <span className="block">
              I{' '}
              <span className="font-serif italic font-normal text-white">
                Build
              </span>{' '}
              Campaigns That
            </span>

            <span className="mt-1 sm:mt-2 inline-flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-2">
              <span>Drive</span>

              {/* Inline Overlapping Platform Badges */}
              <span
                aria-label="Google Ads, Meta Ads, and Google Analytics 4"
                className="inline-flex items-center -space-x-2.5 sm:-space-x-3 py-1 align-middle"
              >
                {/* Badge 1: Google Ads */}
                <span
                  title="Google Ads"
                  className="relative z-30 w-10 h-10 sm:w-13 sm:h-13 lg:w-15 lg:h-15 rounded-full bg-white border-2 border-[#06070B] flex items-center justify-center shadow-lg overflow-hidden"
                >
                  <img
                    src="/assets/icons/google-ads.webp"
                    alt="Google Ads"
                    width={34}
                    height={34}
                    decoding="async"
                    fetchPriority="high"
                    className="w-[56%] h-[56%] object-contain select-none"
                  />
                </span>

                {/* Badge 2: Meta Ads */}
                <span
                  title="Meta Ads"
                  className="relative z-20 w-10 h-10 sm:w-13 sm:h-13 lg:w-15 lg:h-15 rounded-full bg-white border-2 border-[#06070B] flex items-center justify-center shadow-lg overflow-hidden"
                >
                  <img
                    src="/assets/icons/meta-ads.webp"
                    alt="Meta Ads"
                    width={41}
                    height={41}
                    decoding="async"
                    fetchPriority="high"
                    className="w-[68%] h-[68%] object-contain select-none"
                  />
                </span>

                {/* Badge 3: Google Analytics 4 */}
                <span
                  title="GA4 & GTM Conversion Tracking"
                  className="relative z-10 w-10 h-10 sm:w-13 sm:h-13 lg:w-15 lg:h-15 rounded-full bg-white border-2 border-[#06070B] flex items-center justify-center shadow-lg overflow-hidden"
                >
                  <span className="relative w-[56%] h-[56%] overflow-hidden shrink-0 block">
                    <img
                      src="/assets/icons/ga4.webp"
                      alt="Google Analytics 4"
                      width={34}
                      height={34}
                      decoding="async"
                      fetchPriority="high"
                      className="absolute max-w-none select-none"
                      style={{
                        width: '230.794%',
                        height: '235.238%',
                        left: '-54.762%',
                        top: '-12.222%',
                      }}
                    />
                  </span>
                </span>
              </span>

              <span className="font-serif italic font-normal text-white">
                Results
              </span>
            </span>
          </h1>

          {/* Supporting Pill */}
          <div className="mt-6 sm:mt-7 inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2 max-w-full rounded-full bg-[#0C0E16]/95 border border-white/15 text-xs sm:text-sm text-zinc-200 leading-snug text-center shadow-lg">
            <span className="w-2 h-2 rounded-full bg-lime-400 shrink-0" />
            <span>
              Google Ads, Meta Ads &amp; Tracking for Growing Businesses
            </span>
          </div>

          {/* Primary & Secondary Hero CTAs */}
          <div className="mt-8 sm:mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => {
                trackCtaClick({ ctaText: "Let's Talk", ctaLocation: 'hero' });
                onOpenBooking();
              }}
              className="group relative inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-white hover:bg-zinc-100 text-[#09090B] font-display font-bold text-sm sm:text-base border border-white shadow-[0_12px_35px_rgba(255,255,255,0.18)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <a
              href="/case-studies/"
              onClick={(e) => {
                trackCtaClick({
                  ctaText: 'Case Studies',
                  ctaLocation: 'hero',
                });
                if (
                  e.metaKey ||
                  e.ctrlKey ||
                  e.shiftKey ||
                  e.altKey ||
                  e.button !== 0
                ) {
                  return;
                }
                e.preventDefault();
                onExploreWork();
              }}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] text-white font-display font-semibold text-sm sm:text-base border border-white/15 hover:border-white/30 transition-all duration-200 motion-safe:hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Case Studies</span>
              <ArrowUpRight className="w-4 h-4 text-lime-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
