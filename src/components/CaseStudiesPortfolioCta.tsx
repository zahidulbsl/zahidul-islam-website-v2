import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';
import { trackCtaClick } from '../utils/tracking';

interface CaseStudiesPortfolioCtaProps {
  onOpenBooking?: () => void;
}

export const CaseStudiesPortfolioCta: React.FC<
  CaseStudiesPortfolioCtaProps
> = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      role="region"
      aria-labelledby="portfolio-cta-heading"
      data-testid="portfolio-conversion-cta"
      initial={
        prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mt-10 sm:mt-12"
    >
      <div className="rounded-[24px] bg-white border border-zinc-200/90 p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xs">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-12 h-12 rounded-2xl bg-[#FAFAFA] border border-zinc-200/90 flex items-center justify-center text-emerald-600 shrink-0 hidden sm:flex shadow-2xs">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h3
              id="portfolio-cta-heading"
              className="font-display font-bold text-base sm:text-lg text-[#09090B]"
            >
              Have a Similar Campaign or Tracking Goal in Mind?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 mt-1 max-w-2xl leading-relaxed">
              After exploring these client case studies, share your business
              goals and current ad setup below - I&apos;ll review your account
              priorities directly and outline clear next steps.
            </p>
          </div>
        </div>

        <a
          href="#contact"
          onClick={(e) => {
            trackCtaClick({
              ctaText: 'Contact Me',
              ctaLocation: 'case_studies_page_portfolio_cta',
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
            scrollToSection('contact');
          }}
          data-testid="portfolio-cta-contact"
          className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#09090B] hover:bg-zinc-800 text-white font-display font-bold text-xs sm:text-sm transition-all duration-200 motion-safe:hover:-translate-y-0.5 cursor-pointer shrink-0 shadow-sm w-full sm:w-auto"
        >
          <span>Contact Me</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
        </a>
      </div>
    </motion.div>
  );
};

export default CaseStudiesPortfolioCta;
