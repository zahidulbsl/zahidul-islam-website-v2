import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { CaseStudy } from '../data/caseStudies';
import { CASE_STUDIES } from '../data/caseStudies';
import { trackCaseStudyClick } from '../utils/tracking';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { CaseStudyImageFrame } from './ui/CaseStudyImageFrame';

interface CaseStudiesSectionProps {
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
  onOpenBooking?: () => void;
}

type Category =
  | 'All'
  | 'Google Ads'
  | 'Meta Ads'
  | 'eCommerce'
  | 'Lead Generation';

const CATEGORIES: Category[] = [
  'All',
  'Google Ads',
  'Meta Ads',
  'eCommerce',
  'Lead Generation',
];

const PROJECTS = CASE_STUDIES;

const matchesCategory = (project: CaseStudy, category: Category): boolean => {
  if (category === 'All') return true;

  if (category === 'Google Ads') {
    return (
      project.platform === 'Google Ads' ||
      project.platforms.some((platform) =>
        platform.toLowerCase().includes('google')
      )
    );
  }

  if (category === 'Meta Ads') {
    return (
      project.platform === 'Meta Ads' ||
      project.platforms.some((platform) =>
        platform.toLowerCase().includes('meta')
      )
    );
  }

  return project.category === category;
};

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  onSelectCaseStudy,
}) => {
  const [filter, setFilter] = useState<Category>('All');
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [activeCaseSlide, setActiveCaseSlide] = useState(0);
  const caseSliderRef = useRef<HTMLDivElement>(null);

  const handleCaseScroll = () => {
    if (!caseSliderRef.current) return;
    const container = caseSliderRef.current;
    const cards = container.querySelectorAll<HTMLElement>('[data-case-card="true"]');
    if (!cards.length) return;
    const containerLeft = container.getBoundingClientRect().left;
    let closestIndex = 0;
    let minDiff = Infinity;
    cards.forEach((card, idx) => {
      const diff = Math.abs(card.getBoundingClientRect().left - containerLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIndex = idx;
      }
    });
    setActiveCaseSlide(closestIndex);
  };

  const scrollToCaseSlide = (index: number) => {
    if (!caseSliderRef.current) return;
    const container = caseSliderRef.current;
    const cards = container.querySelectorAll<HTMLElement>('[data-case-card="true"]');
    const card = cards[index];
    if (card) {
      const containerRect = container.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      container.scrollTo({
        left: container.scrollLeft + (cardRect.left - containerRect.left),
        behavior: 'smooth',
      });
      setActiveCaseSlide(index);
    }
  };

  useEffect(() => {
    setActiveCaseSlide(0);
    if (caseSliderRef.current) {
      caseSliderRef.current.scrollLeft = 0;
    }
  }, [filter]);

  const filteredProjects = PROJECTS.filter((project) =>
    matchesCategory(project, filter)
  );

  // 1 Redesigned Large Featured Case Study + 6 Initial Regular Cards + Remaining Cards
  // Mobile (<640px) renders remaining cards (slice 1+) in a horizontal swipe carousel
  const featuredProject = filteredProjects[0] ?? null;
  const mobileCarouselProjects = filteredProjects.slice(1);
  const initialRegularProjects = filteredProjects.slice(1, 7);
  const additionalProjects = filteredProjects.slice(7);

  const getCount = (category: Category) =>
    PROJECTS.filter((project) => matchesCategory(project, category)).length;

  // Regular cards structured to match the main Case Studies page cards
  const renderRegularCard = (project: CaseStudy, indexNumber: number) => {
    const formattedIndex = String(indexNumber).padStart(2, '0');
    const coverAlt = project.coverImage?.alt ?? project.title;

    const handleOpen = () => {
      trackCaseStudyClick({
        caseStudyName: project.title,
        caseStudyCategory: project.category,
        caseStudyPosition: indexNumber,
      });
      onSelectCaseStudy(project);
    };

    return (
      <article
        key={project.id}
        data-case-card="true"
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpen();
          }
        }}
        aria-label={`View case study: ${project.title}`}
        className="group w-[84vw] max-w-[330px] shrink-0 snap-start self-stretch sm:w-auto sm:max-w-none sm:shrink sm:h-full rounded-[20px] sm:rounded-[26px] bg-white hover:bg-[#FAFAFA] border border-zinc-200/90 hover:border-[#09090B]/40 p-3.5 sm:p-5 lg:p-6 flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:hover:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none shadow-[0_10px_30px_-12px_rgba(9,9,11,0.06)] hover:shadow-[0_24px_48px_-14px_rgba(9,9,11,0.13)] cursor-pointer touch-manipulation"
      >
        <div className="flex flex-col flex-1">
          {/* 1. CAMPAIGN PROOF IMAGE (Consistent 1:1 Square Frame — never cropped) */}
          <CaseStudyImageFrame
            src={project.coverImage?.src}
            alt={coverAlt}
            fallbackTitle={project.title}
            fallbackMetric={project.primaryMetric}
            className="rounded-[14px] sm:rounded-[18px] border border-zinc-900/10"
          >
            {/* Case Index Badge */}
            <span className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 px-2 sm:px-2.5 py-0.5 rounded-full bg-[#090B10]/85 backdrop-blur-md border border-white/15 font-mono text-[10px] text-zinc-200 tabular-nums">
              #{formattedIndex}
            </span>
          </CaseStudyImageFrame>

          <div
            aria-hidden="true"
            className="my-3 sm:my-3.5 border-t border-zinc-200/80"
          />

          {/* 2. PROJECT TITLE (Consistent 2-Line Height Slot) */}
          <h3 className="font-display font-bold text-[1.02rem] min-[390px]:text-[1.08rem] sm:text-[1.18rem] text-[#09090B] tracking-[-0.02em] leading-[1.35] line-clamp-2 min-h-[2.7em]">
            {project.title}
          </h3>

          {/* 3. DATA-FIRST VERIFIED METRIC STRIP */}
          <div
            data-case-metrics="true"
            className="mt-2.5 sm:mt-3 min-h-[54px] sm:min-h-[60px] rounded-xl bg-[#FAFAFA] group-hover:bg-white border border-zinc-200/80 px-3 sm:px-3.5 py-2 sm:py-2.5 flex items-center justify-between gap-2.5 sm:gap-3 transition-colors duration-300"
          >
            <div className="min-w-0">
              <div className="font-display font-extrabold text-[1.22rem] sm:text-2xl text-[#09090B] tracking-[-0.025em] leading-none tabular-nums">
                {project.primaryMetric}
              </div>
              <div className="mt-0.5 sm:mt-1 font-mono text-[10px] sm:text-[10.5px] font-semibold text-emerald-700 truncate">
                {project.metricLabel}
              </div>
            </div>

            {project.secondaryMetric && (
              <div className="text-right min-w-0 max-w-[56%] sm:max-w-[58%] shrink-0 pl-2.5 sm:pl-3 border-l border-zinc-200/90">
                <div className="font-display font-bold text-xs sm:text-sm text-[#09090B] leading-tight tabular-nums truncate">
                  {project.secondaryMetric}
                </div>
                {project.secondaryMetricLabel && (
                  <div className="mt-0.5 font-mono text-[9.5px] sm:text-[10px] text-zinc-500 leading-tight truncate">
                    {project.secondaryMetricLabel}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 4. SHORT DESCRIPTION (Consistent 3-Line Height Slot) */}
          <p className="mt-2.5 sm:mt-3 text-[12.5px] sm:text-sm text-zinc-600 leading-[1.6] line-clamp-3 min-h-[4.8em]">
            {project.summary}
          </p>
        </div>

        {/* 6. PLATFORM TAGS & VIEW CASE STUDY CTA */}
        <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3.5 border-t border-zinc-200/80 flex flex-col gap-2.5 sm:gap-3 shrink-0 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0 h-[24px] overflow-hidden">
            {project.platforms.slice(0, 3).map((platform) => (
              <span
                key={platform}
                className="px-2 py-0.5 rounded-md bg-zinc-100 border border-zinc-200/80 font-mono text-[10px] font-medium text-zinc-700 whitespace-nowrap max-w-full truncate"
              >
                {platform}
              </span>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="w-full inline-flex items-center justify-between gap-2 px-3.5 py-2.5 min-h-[42px] sm:min-h-[40px] rounded-xl bg-[#FAFAFA] group-hover:bg-[#09090B] group-active:bg-[#09090B] group-active:text-white border border-zinc-200/90 group-hover:border-[#09090B] text-xs font-display font-bold text-[#09090B] group-hover:text-white transition-colors duration-200"
          >
            <span>View Case Study</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="case-studies"
      className="relative py-16 sm:py-20 lg:py-24 bg-[#FAFAFA] text-[#09090B] border-b border-zinc-200/80 scroll-mt-20"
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
          className="max-w-3xl mx-auto text-center mb-8 sm:mb-11"
        >
          <span className="dm-pill-light mb-4">
            Verified Campaign Portfolio
          </span>

          <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.5rem] text-[#09090B] tracking-[-0.03em] leading-[1.08]">
            Proven Campaign{' '}
            <span className="font-serif italic font-normal text-[#09090B]">
              Results
            </span>{' '}
            <span className="block">Across Real Businesses.</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed max-w-2xl mx-auto">
            Explore 12 documented Google Ads and Meta Ads campaigns across local
            home services, healthcare and financial firms, and online stores.
            Revenue figures reflect gross attributed sales, not net profit, and
            past results do not guarantee future outcomes.
          </p>
        </motion.div>

        {/* ===================================================================
            2. CATEGORY FILTER PILLS
        =================================================================== */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto scrollbar-hide pb-2 mb-8 sm:mb-10">
          {CATEGORIES.map((category) => {
            const active = filter === category;
            const count = getCount(category);

            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={active}
                className={`shrink-0 rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-display font-semibold border transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-[#09090B] text-white border-[#09090B] shadow-md'
                    : 'bg-white text-zinc-600 border-zinc-200/90 hover:text-[#09090B] hover:border-zinc-400'
                }`}
              >
                {category}
                <span
                  className={`ml-1.5 font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
                    active
                      ? 'bg-white/15 text-emerald-300'
                      : 'bg-zinc-100 text-zinc-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ===================================================================
            3. ONE REDESIGNED LARGE FEATURED CASE STUDY CARD
        =================================================================== */}
        {featuredProject && (
          <motion.article
            key={`featured-${featuredProject.id}`}
            data-featured-case-card="true"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => {
              trackCaseStudyClick({
                caseStudyName: featuredProject.title,
                caseStudyCategory: featuredProject.category,
                caseStudyPosition: 1,
              });
              onSelectCaseStudy(featuredProject);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                trackCaseStudyClick({
                  caseStudyName: featuredProject.title,
                  caseStudyCategory: featuredProject.category,
                  caseStudyPosition: 1,
                });
                onSelectCaseStudy(featuredProject);
              }
            }}
            aria-label={`Featured case study: ${featuredProject.title}`}
            className="group relative overflow-hidden rounded-[24px] sm:rounded-[30px] bg-[#080A10] text-white border border-white/10 hover:border-white/20 p-4 sm:p-6 lg:p-8 mb-8 sm:mb-10 shadow-[0_28px_70px_-20px_rgba(9,9,11,0.34)] cursor-pointer transition-all duration-300 motion-safe:hover:-translate-y-1"
          >
            {/* Subtle Editorial Atmosphere */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-dot-matrix-dark opacity-30 [mask-image:radial-gradient(ellipse_65%_65%_at_85%_20%,#000_10%,transparent_80%)]"
            />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 lg:gap-9 md:items-center">
              {/* LEFT COLUMN: CLEAN 1:1 CAMPAIGN IMAGE (5 COLS) */}
              <div className="md:col-span-5 w-full max-w-[300px] sm:max-w-[360px] md:max-w-none mx-auto">
                <CaseStudyImageFrame
                  src={featuredProject.coverImage?.src}
                  alt={featuredProject.coverImage?.alt ?? featuredProject.title}
                  fallbackTitle={featuredProject.title}
                  fallbackMetric={featuredProject.primaryMetric}
                  loading="eager"
                  sizeHint={800}
                  className="rounded-[16px] sm:rounded-[22px] border border-white/12 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.7)]"
                />
              </div>

              {/* RIGHT COLUMN: EDITORIAL CONTEXT, METRICS & CTA (7 COLS) */}
              <div className="md:col-span-7 flex flex-col justify-between min-w-0">
                {/* 1. Minimal Eyebrow Row */}
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                  <span className="inline-flex items-center gap-2 font-mono text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-lime-400 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime-400" />
                    <span>Featured Case Study</span>
                  </span>
                  <span className="font-mono text-[10.5px] sm:text-[11px] text-zinc-400 truncate">
                    {featuredProject.portfolioCategory}
                  </span>
                </div>

                {/* 2. Headline & Campaign Context */}
                <div className="mt-3.5 sm:mt-4">
                  <h3 className="font-display font-bold text-[1.22rem] min-[390px]:text-[1.35rem] sm:text-[1.65rem] lg:text-[2rem] text-white tracking-[-0.028em] leading-[1.16] [text-wrap:balance]">
                    {featuredProject.title}
                  </h3>

                  <p className="mt-2.5 sm:mt-3 text-[13px] sm:text-[14.5px] text-zinc-300 leading-[1.62] line-clamp-3 sm:line-clamp-none">
                    {featuredProject.summary}
                  </p>
                </div>

                {/* 3. Prominent Performance KPI Panel */}
                <div className="mt-4 sm:mt-5 rounded-2xl bg-white/[0.04] border border-white/[0.09] px-4 py-3.5 sm:px-5 sm:py-4 grid grid-cols-2 divide-x divide-white/[0.08]">
                  <div className="pr-3 sm:pr-5 min-w-0">
                    <div className="font-display font-extrabold text-[1.35rem] min-[390px]:text-2xl sm:text-[1.85rem] lg:text-[2rem] text-white tracking-[-0.03em] leading-none tabular-nums truncate">
                      {featuredProject.primaryMetric}
                    </div>
                    <div className="mt-1.5 font-mono text-[10.5px] sm:text-xs font-medium text-emerald-300 truncate">
                      {featuredProject.metricLabel}
                    </div>
                  </div>

                  {featuredProject.secondaryMetric && (
                    <div className="pl-3 sm:pl-5 min-w-0">
                      <div className="font-display font-extrabold text-[1.15rem] min-[390px]:text-xl sm:text-[1.55rem] lg:text-[1.7rem] text-white tracking-[-0.025em] leading-none tabular-nums truncate">
                        {featuredProject.secondaryMetric}
                      </div>
                      {featuredProject.secondaryMetricLabel && (
                        <div className="mt-1.5 font-mono text-[10px] sm:text-xs text-zinc-400 truncate">
                          {featuredProject.secondaryMetricLabel}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* 4. Action Row Matching Homepage Button System */}
                <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <span className="hidden sm:inline-flex items-center gap-2 font-mono text-xs text-zinc-400 truncate">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80 shrink-0" />
                    <span>{featuredProject.campaignType}</span>
                  </span>

                  <span className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white group-hover:bg-zinc-100 text-[#09090B] font-display font-bold text-xs sm:text-sm border border-white shadow-[0_12px_30px_-10px_rgba(255,255,255,0.22)] transition-all duration-200 motion-safe:group-hover:-translate-y-0.5 whitespace-nowrap">
                    <span>View Case Study</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* ===================================================================
            4. REMAINING SMALL CASE STUDY CARDS
               Mobile (<640px): All remaining projects in one horizontal swipe carousel
               Tablet/Desktop (>=640px): Initial 6 cards + expandable See All Projects
        =================================================================== */}
        {mobileCarouselProjects.length > 0 && (
          <div className="sm:hidden">
            <div
              ref={caseSliderRef}
              onScroll={handleCaseScroll}
              className="flex overflow-x-auto snap-x snap-mandatory scroll-pl-4 gap-3.5 items-stretch -mx-4 px-4 pb-2 scrollbar-none slider-touch-track"
            >
              {mobileCarouselProjects.map((project, idx) =>
                renderRegularCard(project, idx + 2)
              )}
            </div>

            {mobileCarouselProjects.length > 1 && (
              <div className="pt-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-zinc-600">
                  <span className="font-bold text-[#09090B]">
                    {String(activeCaseSlide + 1).padStart(2, '0')}
                  </span>
                  <span>/</span>
                  <span>{String(mobileCarouselProjects.length).padStart(2, '0')}</span>
                  <span className="ml-1">· Swipe projects</span>
                </div>

                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Case studies pagination"
                >
                  {mobileCarouselProjects.map((proj, i) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => scrollToCaseSlide(i)}
                      aria-label={`Go to project ${i + 1}`}
                      aria-selected={activeCaseSlide === i}
                      className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                        activeCaseSlide === i
                          ? 'w-5 bg-[#09090B]'
                          : 'w-1.5 bg-zinc-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {initialRegularProjects.length > 0 && (
          <div className="hidden sm:grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {initialRegularProjects.map((project, idx) =>
              renderRegularCard(project, idx + 2)
            )}
          </div>
        )}

        {/* ===================================================================
            5. REMAINING CASE STUDIES (Tablet/Desktop Only — Revealed when SEE ALL PROJECTS is clicked)
        =================================================================== */}
        <AnimatePresence initial={false}>
          {showAllProjects && additionalProjects.length > 0 && (
            <motion.div
              key="additional-case-studies"
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 28 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="hidden sm:block overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch pt-1">
                {additionalProjects.map((project, idx) =>
                  renderRegularCard(project, idx + 8)
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ===================================================================
            6. SEE ALL PROJECTS / SHOW LESS BUTTON (Tablet/Desktop Only — Removed on Mobile)
        =================================================================== */}
        {additionalProjects.length > 0 && (
          <div className="hidden sm:flex mt-10 sm:mt-12 flex-col items-center justify-center">
            <button
              type="button"
              onClick={() => setShowAllProjects((prev) => !prev)}
              aria-expanded={showAllProjects}
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#09090B] hover:bg-zinc-800 text-white font-display font-bold text-xs sm:text-sm border border-[#09090B] shadow-[0_14px_34px_-10px_rgba(9,9,11,0.35)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{showAllProjects ? 'Show Less' : 'See All Projects'}</span>
              <span className="px-2 py-0.5 rounded-full bg-white/15 font-mono text-[11px] text-emerald-300">
                {showAllProjects
                  ? `Showing All ${filteredProjects.length}`
                  : `+${additionalProjects.length} More`}
              </span>
              {showAllProjects ? (
                <ChevronUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
              ) : (
                <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default CaseStudiesSection;
