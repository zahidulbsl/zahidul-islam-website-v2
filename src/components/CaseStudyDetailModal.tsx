import React, { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import {
  CASE_STUDIES,
  type CaseStudy,
  type CaseStudyImage,
} from '../data/caseStudies';
import { PORTFOLIO_PROJECTS } from '../data/portfolioProjects';
import { trackCtaClick } from '../utils/tracking';
import {
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { useBodyScrollLock } from '../utils/bodyScrollLock';
import {
  CaseStudyImageFrame,
  buildCaseStudyFallbackSvg,
} from './ui/CaseStudyImageFrame';

interface CaseStudyDetailModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onOpenBooking: () => void;
  onSelectCaseStudy?: (caseStudy: CaseStudy) => void;
}

const TRACKING_PLATFORM_KEYWORDS = [
  'ga4',
  'analytics',
  'tag manager',
  'gtm',
  'pixel',
  'capi',
  'merchant center',
];

/**
 * Extracts only the advertising channels & campaign formats documented for this project
 * (leaving tracking/analytics technologies for Section D so nothing is duplicated).
 */
function getAdvertisingExpertise(caseStudy: CaseStudy): string[] {
  const items: string[] = [];
  const addUnique = (label: string) => {
    const clean = label.trim();
    if (
      clean &&
      !items.some((existing) => existing.toLowerCase() === clean.toLowerCase())
    ) {
      items.push(clean);
    }
  };

  for (const platform of caseStudy.platforms) {
    const lower = platform.toLowerCase();
    const isTrackingTool = TRACKING_PLATFORM_KEYWORDS.some((kw) =>
      lower.includes(kw)
    );
    if (!isTrackingTool) {
      addUnique(platform);
    }
  }

  if (caseStudy.campaignType) {
    addUnique(caseStudy.campaignType);
  }

  return items;
}

/**
 * Derives only the verified tracking & technical capabilities explicitly present
 * in the project's `platforms` and `trackingSetup` fields — never inventing tools.
 */
function getTechnicalCapabilities(caseStudy: CaseStudy): string[] {
  const corpus = [
    ...caseStudy.platforms,
    ...caseStudy.trackingSetup,
  ]
    .join(' ')
    .toLowerCase();

  const capabilities: string[] = [];

  if (corpus.includes('ga4') || corpus.includes('google analytics')) {
    capabilities.push('Google Analytics 4 (GA4)');
  }
  if (corpus.includes('tag manager') || corpus.includes('gtm')) {
    capabilities.push('Google Tag Manager (GTM)');
  }
  if (corpus.includes('merchant center')) {
    capabilities.push('Google Merchant Center');
  }
  if (corpus.includes('pixel')) {
    capabilities.push('Meta Pixel');
  }
  if (corpus.includes('capi') || corpus.includes('conversions api')) {
    capabilities.push('Conversions API (CAPI)');
  }
  if (corpus.includes('purchase')) {
    capabilities.push('Purchase Tracking');
  }
  if (corpus.includes('revenue') || corpus.includes('order value') || corpus.includes('purchase value')) {
    capabilities.push('Order Value Attribution');
  }
  if (corpus.includes('call')) {
    capabilities.push('Call Conversion Tracking');
  }
  if (corpus.includes('form')) {
    capabilities.push('Lead Form Tracking');
  }
  if (
    !corpus.includes('call') &&
    !corpus.includes('form') &&
    corpus.includes('lead')
  ) {
    capabilities.push('Lead Event Configuration');
  }
  if (corpus.includes('conversion') && capabilities.length < 3) {
    capabilities.push('Conversion Tracking');
  }

  return capabilities;
}

export const CaseStudyDetailModal: React.FC<CaseStudyDetailModalProps> = ({
  caseStudy,
  onClose,
  onOpenBooking,
  onSelectCaseStudy,
}) => {
  const [lightboxImage, setLightboxImage] = useState<CaseStudyImage | null>(
    null
  );
  const [activeVisualSlide, setActiveVisualSlide] = useState(0);
  const [showAllVisuals, setShowAllVisuals] = useState(false);
  const modalBodyRef = useRef<HTMLDivElement>(null);
  const visualSliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLightboxImage(null);
    setActiveVisualSlide(0);
    setShowAllVisuals(false);
    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0;
    }
    if (visualSliderRef.current) {
      visualSliderRef.current.scrollLeft = 0;
    }
  }, [caseStudy?.id]);

  const baseIndex = caseStudy
    ? CASE_STUDIES.findIndex((project) => project.id === caseStudy.id)
    : -1;
  const activeCollection =
    baseIndex >= 0 ? CASE_STUDIES : PORTFOLIO_PROJECTS;
  const currentIndex = caseStudy
    ? baseIndex >= 0
      ? baseIndex
      : PORTFOLIO_PROJECTS.findIndex((project) => project.id === caseStudy.id)
    : -1;
  const totalCount = activeCollection.length;

  const rawImages: CaseStudyImage[] = caseStudy
    ? [caseStudy.coverImage, ...caseStudy.galleryImages].filter(
        (img): img is CaseStudyImage => Boolean(img)
      )
    : [];

  const allImages: CaseStudyImage[] = rawImages.filter(
    (img, idx, arr) => arr.findIndex((other) => other.src === img.src) === idx
  );

  const visibleDesktopImages =
    allImages.length > 4 && !showAllVisuals
      ? allImages.slice(0, 4)
      : allImages;

  const handleNextProject = () => {
    if (currentIndex < 0 || !onSelectCaseStudy || totalCount === 0) return;
    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0;
    }
    if (visualSliderRef.current) {
      visualSliderRef.current.scrollLeft = 0;
    }
    const nextIndex = (currentIndex + 1) % totalCount;
    onSelectCaseStudy(activeCollection[nextIndex]);
  };

  const handlePrevProject = () => {
    if (currentIndex < 0 || !onSelectCaseStudy || totalCount === 0) return;
    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0;
    }
    if (visualSliderRef.current) {
      visualSliderRef.current.scrollLeft = 0;
    }
    const prevIndex = (currentIndex - 1 + totalCount) % totalCount;
    onSelectCaseStudy(activeCollection[prevIndex]);
  };

  // Preload adjacent case study cover images so Next/Prev switches cleanly
  useEffect(() => {
    if (currentIndex < 0 || totalCount < 2 || typeof window === 'undefined') {
      return;
    }
    const adjacent = [
      activeCollection[(currentIndex + 1) % totalCount],
      activeCollection[(currentIndex - 1 + totalCount) % totalCount],
    ];
    adjacent.forEach((project) => {
      const src = project?.coverImage?.src;
      if (src) {
        const preloader = new window.Image();
        preloader.src = src;
      }
    });
  }, [currentIndex, totalCount, activeCollection]);

  const handleVisualScroll = () => {
    if (!visualSliderRef.current) return;
    const container = visualSliderRef.current;
    const slides = container.querySelectorAll<HTMLElement>(
      '[data-visual-slide="true"]'
    );
    if (!slides.length) return;
    const containerLeft = container.getBoundingClientRect().left;
    let closestIndex = 0;
    let minDiff = Infinity;
    slides.forEach((slide, idx) => {
      const diff = Math.abs(slide.getBoundingClientRect().left - containerLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIndex = idx;
      }
    });
    setActiveVisualSlide(closestIndex);
  };

  const scrollToVisualSlide = (index: number) => {
    if (!visualSliderRef.current) return;
    const container = visualSliderRef.current;
    const slides = container.querySelectorAll<HTMLElement>(
      '[data-visual-slide="true"]'
    );
    const targetSlide = slides[index];
    if (targetSlide) {
      const containerRect = container.getBoundingClientRect();
      const slideRect = targetSlide.getBoundingClientRect();
      container.scrollTo({
        left: container.scrollLeft + (slideRect.left - containerRect.left),
        behavior: 'smooth',
      });
      setActiveVisualSlide(index);
    }
  };

  useEffect(() => {
    if (!caseStudy) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else {
          onClose();
        }
        return;
      }

      if (lightboxImage && allImages.length > 1) {
        const idx = allImages.findIndex((img) => img.src === lightboxImage.src);
        if (idx >= 0 && e.key === 'ArrowRight') {
          setLightboxImage(allImages[(idx + 1) % allImages.length]);
        } else if (idx >= 0 && e.key === 'ArrowLeft') {
          setLightboxImage(
            allImages[(idx - 1 + allImages.length) % allImages.length]
          );
        }
        return;
      }

      if (!lightboxImage && e.key === 'ArrowRight') {
        handleNextProject();
      }
      if (!lightboxImage && e.key === 'ArrowLeft') {
        handlePrevProject();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [caseStudy, lightboxImage, currentIndex, allImages]);

  useBodyScrollLock(Boolean(caseStudy));

  if (!caseStudy || typeof document === 'undefined') return null;

  const formattedNumber = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalCount).padStart(2, '0');

  const verifiedMetrics =
    caseStudy.results?.metrics && caseStudy.results.metrics.length > 0
      ? caseStudy.results.metrics
      : [
          { label: caseStudy.metricLabel, value: caseStudy.primaryMetric },
          ...(caseStudy.secondaryMetric && caseStudy.secondaryMetricLabel
            ? [
                {
                  label: caseStudy.secondaryMetricLabel,
                  value: caseStudy.secondaryMetric,
                },
              ]
            : []),
        ];

  const executionPoints = [
    ...caseStudy.strategy,
    ...caseStudy.campaignStructure,
  ];
  const adExpertiseTags = getAdvertisingExpertise(caseStudy);
  const technicalCapabilities = getTechnicalCapabilities(caseStudy);
  const primaryImage = caseStudy.coverImage ?? allImages[0] ?? null;

  return createPortal(
    <>
      <div
        className="fixed inset-0 z-[99999] flex items-center justify-center p-2 sm:p-5 lg:p-6 overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-label={`Case study details: ${caseStudy.title}`}
      >
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/82 backdrop-blur-md cursor-pointer touch-none"
          onClick={onClose}
          aria-label="Close case study modal backdrop"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          data-lenis-prevent="true"
          className="relative z-10 w-full max-w-4xl max-h-[94dvh] sm:max-h-[90vh] flex flex-col rounded-[22px] sm:rounded-[30px] bg-white text-[#09090B] border border-zinc-200 shadow-[0_32px_95px_rgba(0,0,0,0.7)] overflow-hidden overscroll-contain"
        >
          {/* =================================================================
              1. STICKY TOP CONTROL BAR
          ================================================================= */}
          <div className="shrink-0 flex items-center justify-between gap-2 sm:gap-3 px-3.5 sm:px-7 py-3 sm:py-3.5 bg-[#090B10] text-white border-b border-white/10 z-20">
            <div className="flex items-center gap-2 min-w-0">
              <span className="px-2.5 sm:px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-mono text-[11px] sm:text-xs font-bold text-emerald-300 shrink-0 tabular-nums">
                Case {formattedNumber} / {formattedTotal}
              </span>
              <span className="hidden min-[375px]:inline-block px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[10.5px] sm:text-[11px] text-zinc-200 truncate max-w-[165px] sm:max-w-none">
                {caseStudy.platform}
              </span>
              <span className="hidden md:inline font-serif italic text-sm text-zinc-400 truncate">
                {caseStudy.clientIndustry}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {onSelectCaseStudy && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevProject}
                    className="inline-flex items-center justify-center gap-1 w-9 h-9 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-xs font-mono text-zinc-200 hover:text-white transition-colors cursor-pointer"
                    title="Previous Case Study (Arrow Left)"
                    aria-label="Previous Case Study"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                    <span className="hidden sm:inline">Prev</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextProject}
                    className="inline-flex items-center justify-center gap-1 w-9 h-9 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-xs font-mono text-zinc-200 hover:text-white transition-colors cursor-pointer"
                    title="Next Case Study (Arrow Right)"
                    aria-label="Next Case Study"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/[0.08] hover:bg-white text-zinc-200 hover:text-[#09090B] border border-white/15 transition-colors cursor-pointer ml-0.5 sm:ml-1"
                title="Close Case Study (Escape)"
                aria-label="Close case study modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* =================================================================
              2. SCROLLABLE CASE STUDY CONTENT (A → E CLIENT HIERARCHY)
          ================================================================= */}
          <div
            ref={modalBodyRef}
            data-lenis-prevent="true"
            className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y p-4 sm:p-7 lg:p-8 space-y-6 sm:space-y-7 [-webkit-overflow-scrolling:touch]"
          >
            {/* ---------------------------------------------------------------
                A. PROJECT OVERVIEW (Title, Industry, Platform, Summary, 1:1 Main Visual)
            --------------------------------------------------------------- */}
            <section
              aria-labelledby="cs-section-overview"
              className="rounded-[20px] sm:rounded-[24px] bg-[#0B0D14] text-white p-5 sm:p-7 border border-zinc-900 shadow-lg"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 items-center">
                {/* Overview Copy */}
                <div className="md:col-span-7 space-y-3.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-mono text-[10.5px] sm:text-[11px] font-semibold text-emerald-300">
                      {caseStudy.platform}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[10.5px] sm:text-[11px] text-zinc-200">
                      {caseStudy.clientIndustry}
                    </span>
                    <span className="font-mono text-[10.5px] text-zinc-400">
                      {caseStudy.category}
                    </span>
                  </div>

                  <h2
                    id="cs-section-overview"
                    className="font-display font-bold text-xl min-[375px]:text-2xl sm:text-[1.65rem] lg:text-[1.9rem] text-white tracking-[-0.025em] leading-[1.16] text-balance"
                  >
                    {caseStudy.title}
                  </h2>

                  <p className="text-[13px] sm:text-sm text-zinc-300 leading-relaxed">
                    {caseStudy.summary}
                  </p>

                  {caseStudy.campaignType && (
                    <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 border-t border-white/[0.08]">
                      <span className="pt-2.5 font-mono text-[11px]">
                        <span className="text-zinc-500">Campaign Type: </span>
                        <span className="text-zinc-200 font-medium">
                          {caseStudy.campaignType}
                        </span>
                      </span>
                    </div>
                  )}
                </div>

                {/* 1:1 Main Campaign Visual (Click to Zoom) */}
                {primaryImage && (
                  <div className="md:col-span-5 w-full max-w-[340px] mx-auto md:max-w-none">
                    <button
                      type="button"
                      onClick={() => setLightboxImage(primaryImage)}
                      aria-label={`Expand main campaign screenshot: ${primaryImage.alt}`}
                      className="group relative block w-full text-left rounded-[16px] sm:rounded-[18px] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    >
                      <CaseStudyImageFrame
                        src={primaryImage.src}
                        alt={primaryImage.alt}
                        fallbackTitle={caseStudy.title}
                        fallbackMetric={caseStudy.primaryMetric}
                        loading="eager"
                        sizeHint={640}
                        className="rounded-[16px] sm:rounded-[18px] border border-white/15 shadow-[0_16px_40px_-14px_rgba(0,0,0,0.65)]"
                      >
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#090B10]/85 backdrop-blur-md border border-white/15 font-mono text-[10px] font-semibold text-zinc-200 group-hover:text-white group-hover:border-white/30 transition-colors">
                          <Maximize2 className="w-3 h-3 text-emerald-400" />
                          <span>Zoom</span>
                        </span>
                      </CaseStudyImageFrame>
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* ---------------------------------------------------------------
                B. KEY RESULTS (Minimal Scannable KPI Strip — Only Existing Metrics)
            --------------------------------------------------------------- */}
            {verifiedMetrics.length > 0 && (
              <section aria-labelledby="cs-section-results" className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                      Key Results
                    </span>
                    <h3
                      id="cs-section-results"
                      className="font-display font-bold text-base sm:text-lg text-[#09090B] leading-snug"
                    >
                      Verified Campaign Metrics
                    </h3>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/90 font-mono text-[10.5px] font-semibold text-emerald-800">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Documented Account Data</span>
                  </span>
                </div>

                <div
                  className={`grid gap-2.5 sm:gap-3.5 ${
                    verifiedMetrics.length === 3
                      ? 'grid-cols-1 min-[440px]:grid-cols-3'
                      : verifiedMetrics.length === 2
                        ? 'grid-cols-2'
                        : 'grid-cols-2 sm:grid-cols-4'
                  }`}
                >
                  {verifiedMetrics.map((metric, idx) => (
                    <div
                      key={`${metric.label}-${idx}`}
                      className={`rounded-2xl p-3.5 sm:p-4 border flex flex-col justify-between gap-1.5 ${
                        idx === 0
                          ? 'bg-emerald-50/55 border-emerald-200/90'
                          : 'bg-[#FAFAFA] border-zinc-200/90'
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] sm:text-[10.5px] uppercase tracking-wider leading-snug ${
                          idx === 0
                            ? 'text-emerald-800 font-semibold'
                            : 'text-zinc-500 font-medium'
                        }`}
                      >
                        {metric.label}
                      </span>
                      <div className="font-display font-extrabold text-lg sm:text-xl lg:text-[1.35rem] text-[#09090B] tracking-[-0.02em] leading-snug tabular-nums break-words">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ---------------------------------------------------------------
                C. CHALLENGE & STRATEGY EXECUTION
            --------------------------------------------------------------- */}
            {(caseStudy.campaignObjective ||
              caseStudy.challenges.length > 0 ||
              executionPoints.length > 0) && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-stretch">
                {/* Business Challenge & Objective */}
                {(caseStudy.campaignObjective ||
                  caseStudy.challenges.length > 0) && (
                  <section
                    aria-labelledby="cs-section-challenge"
                    className={`${
                      executionPoints.length > 0
                        ? 'md:col-span-5'
                        : 'md:col-span-12'
                    } rounded-[20px] bg-[#FAFAFA] border border-zinc-200/90 p-4 sm:p-6 flex flex-col justify-between gap-4`}
                  >
                    <div className="space-y-3">
                      <div className="pb-2.5 border-b border-zinc-200/80">
                        <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                          Business Challenge
                        </span>
                        <h3
                          id="cs-section-challenge"
                          className="font-display font-bold text-base sm:text-lg text-[#09090B] leading-snug mt-0.5"
                        >
                          Objective &amp; Bottlenecks
                        </h3>
                      </div>

                      {caseStudy.campaignObjective && (
                        <p className="text-[13px] sm:text-sm text-zinc-700 leading-relaxed">
                          {caseStudy.campaignObjective}
                        </p>
                      )}

                      {caseStudy.challenges.length > 0 && (
                        <ul className="space-y-2 pt-1">
                          {caseStudy.challenges.map((challenge, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-[12.5px] sm:text-[13.5px] text-zinc-600 leading-relaxed"
                            >
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0 mt-2"
                              />
                              <span>{challenge}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </section>
                )}

                {/* Strategy, Targeting, Structure & Optimization */}
                {executionPoints.length > 0 && (
                  <section
                    aria-labelledby="cs-section-strategy"
                    className={`${
                      caseStudy.campaignObjective ||
                      caseStudy.challenges.length > 0
                        ? 'md:col-span-7'
                        : 'md:col-span-12'
                    } rounded-[20px] bg-[#FAFAFA] border border-zinc-200/90 p-4 sm:p-6 flex flex-col justify-between gap-4`}
                  >
                    <div className="space-y-3">
                      <div className="pb-2.5 border-b border-zinc-200/80">
                        <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                          Strategy &amp; Execution
                        </span>
                        <h3
                          id="cs-section-strategy"
                          className="font-display font-bold text-base sm:text-lg text-[#09090B] leading-snug mt-0.5"
                        >
                          Targeting, Structure &amp; Optimization
                        </h3>
                      </div>

                      <ul className="space-y-2.5">
                        {executionPoints.map((point, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-[13px] sm:text-sm text-zinc-700 leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {adExpertiseTags.length > 0 && (
                      <div className="pt-3 border-t border-zinc-200/80 flex flex-wrap items-center gap-1.5">
                        {adExpertiseTags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md bg-white border border-zinc-200/90 font-mono text-[10.5px] font-medium text-zinc-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </section>
                )}
              </div>
            )}

            {/* ---------------------------------------------------------------
                D. TRACKING & TECHNICAL EXPERTISE
            --------------------------------------------------------------- */}
            {(caseStudy.trackingSetup.length > 0 ||
              technicalCapabilities.length > 0) && (
              <section
                aria-labelledby="cs-section-tracking"
                className="rounded-[20px] bg-white border border-zinc-200/90 p-4 sm:p-6 space-y-3.5"
              >
                <div className="pb-2.5 border-b border-zinc-200/80">
                  <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                    Tracking &amp; Technical Expertise
                  </span>
                  <h3
                    id="cs-section-tracking"
                    className="font-display font-bold text-base sm:text-lg text-[#09090B] leading-snug mt-0.5"
                  >
                    Conversion Tracking &amp; Attribution Setup
                  </h3>
                </div>

                {technicalCapabilities.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    {technicalCapabilities.map((capability) => (
                      <span
                        key={capability}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50/70 border border-emerald-200/90 font-mono text-[10.5px] sm:text-[11px] font-semibold text-emerald-900"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0"
                        />
                        <span>{capability}</span>
                      </span>
                    ))}
                  </div>
                )}

                {caseStudy.trackingSetup.length > 0 && (
                  <ul
                    className={`grid grid-cols-1 ${
                      caseStudy.trackingSetup.length > 1 ? 'md:grid-cols-2' : ''
                    } gap-2.5`}
                  >
                    {caseStudy.trackingSetup.map((track, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 rounded-xl bg-[#FAFAFA] border border-zinc-200/80 px-3.5 py-3 text-[13px] sm:text-sm text-zinc-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{track}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {/* ---------------------------------------------------------------
                E. CAMPAIGN EVIDENCE (1:1 Gallery + Lightbox Inspection)
            --------------------------------------------------------------- */}
            {allImages.length > 0 && (
              <section
                aria-labelledby="cs-section-visuals"
                className="pt-2 border-t border-zinc-200/80 space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                      Campaign Evidence
                    </span>
                    <h3
                      id="cs-section-visuals"
                      className="font-display font-bold text-base sm:text-lg text-[#09090B] leading-snug mt-0.5"
                    >
                      Original Campaign {allImages.length > 1 ? 'Screenshots' : 'Screenshot'}
                    </h3>
                  </div>
                  <span className="text-[11px] sm:text-xs text-zinc-500 font-mono">
                    Click screenshot to expand
                  </span>
                </div>

                {allImages.length === 1 ? (
                  /* Single-Screenshot Clean Evidence Card */
                  <div className="rounded-[20px] bg-[#FAFAFA] border border-zinc-200/90 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-center">
                    <div className="sm:col-span-5 w-full max-w-[300px] mx-auto sm:max-w-none">
                      <div
                        onClick={() => setLightboxImage(allImages[0])}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setLightboxImage(allImages[0]);
                          }
                        }}
                        aria-label={`Expand screenshot: ${allImages[0].caption}`}
                        className="group cursor-pointer rounded-[16px] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B]"
                      >
                        <CaseStudyImageFrame
                          src={allImages[0].src}
                          alt={allImages[0].alt}
                          fallbackTitle={caseStudy.title}
                          fallbackMetric={caseStudy.primaryMetric}
                          className="rounded-[16px] border border-zinc-900/15 shadow-sm"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-7 space-y-3.5 min-w-0">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 block mb-1">
                          Documented Account Proof
                        </span>
                        <p className="text-[13px] sm:text-sm text-[#09090B] font-medium leading-relaxed">
                          {allImages[0].caption}
                        </p>
                      </div>

                      {caseStudy.keyTakeaways.length > 0 && (
                        <ul className="space-y-2 pt-2.5 border-t border-zinc-200/80">
                          {caseStudy.keyTakeaways.map((takeaway, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-xs sm:text-[13px] text-zinc-600 leading-relaxed"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{takeaway}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => setLightboxImage(allImages[0])}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-zinc-100 border border-zinc-300 text-xs font-display font-semibold text-[#09090B] transition-colors cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Inspect Full-Screen Screenshot</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Multi-Screenshot Gallery (Mobile Swipe + Desktop 2-Col 1:1 Grid) */
                  <>
                    <div className="md:hidden">
                      <div
                        ref={visualSliderRef}
                        onScroll={handleVisualScroll}
                        className="flex overflow-x-auto snap-x snap-mandatory scroll-pl-4 gap-3.5 -mx-4 px-4 pb-2 scrollbar-none slider-touch-track"
                      >
                        {allImages.map((img) => (
                          <div
                            key={img.id}
                            data-visual-slide="true"
                            onClick={() => setLightboxImage(img)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setLightboxImage(img);
                              }
                            }}
                            aria-label={`Inspect visual: ${img.caption}`}
                            className="w-[85%] shrink-0 snap-start rounded-[18px] overflow-hidden bg-white border border-zinc-200 cursor-pointer shadow-sm flex flex-col justify-between"
                          >
                            <CaseStudyImageFrame
                              src={img.src}
                              alt={img.alt}
                              fallbackTitle={caseStudy.title}
                              fallbackMetric={caseStudy.primaryMetric}
                              className="rounded-none border-0"
                            />
                            <div className="px-3.5 py-3 bg-[#FAFAFA] border-t border-zinc-200/80 flex items-center justify-between gap-2.5">
                              <span className="text-xs text-zinc-700 line-clamp-2 leading-snug">
                                {img.caption}
                              </span>
                              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white border border-zinc-200 text-[10.5px] font-mono font-semibold text-[#09090B] shrink-0">
                                <Maximize2 className="w-3 h-3" />
                                <span>Zoom</span>
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2.5 flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                          <strong className="text-[#09090B]">
                            {String(activeVisualSlide + 1).padStart(2, '0')}
                          </strong>{' '}
                          / {String(allImages.length).padStart(2, '0')} · Swipe visuals
                        </span>

                        <div
                          className="flex items-center gap-1"
                          role="tablist"
                          aria-label="Campaign visual slides"
                        >
                          {allImages.map((img, i) => (
                            <button
                              key={img.id}
                              type="button"
                              onClick={() => scrollToVisualSlide(i)}
                              aria-label={`View screenshot ${i + 1}`}
                              aria-selected={activeVisualSlide === i}
                              className="p-1.5 cursor-pointer flex items-center justify-center"
                            >
                              <span
                                className={`block h-1.5 rounded-full transition-all duration-300 ${
                                  activeVisualSlide === i
                                    ? 'w-5 bg-[#09090B]'
                                    : 'w-1.5 bg-zinc-300'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="hidden md:block space-y-4">
                      <div className="grid md:grid-cols-2 gap-5">
                        {visibleDesktopImages.map((img) => (
                          <div
                            key={img.id}
                            onClick={() => setLightboxImage(img)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setLightboxImage(img);
                              }
                            }}
                            aria-label={`Expand screenshot: ${img.caption}`}
                            className="group relative rounded-[20px] overflow-hidden bg-white border border-zinc-200 cursor-pointer shadow-sm flex flex-col justify-between"
                          >
                            <CaseStudyImageFrame
                              src={img.src}
                              alt={img.alt}
                              fallbackTitle={caseStudy.title}
                              fallbackMetric={caseStudy.primaryMetric}
                              className="rounded-none border-0"
                            />
                            <div className="px-4 py-3 bg-[#FAFAFA] border-t border-zinc-200/80 flex items-center justify-between gap-2">
                              <span className="text-xs text-zinc-600 truncate">
                                {img.caption}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#09090B] shrink-0">
                                <Maximize2 className="w-3.5 h-3.5" />
                                <span>Expand</span>
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {allImages.length > 4 && (
                        <div className="flex justify-center pt-1">
                          <button
                            type="button"
                            onClick={() => setShowAllVisuals((prev) => !prev)}
                            className="px-4 py-2 rounded-xl bg-[#FAFAFA] hover:bg-zinc-100 border border-zinc-300 text-xs font-display font-semibold text-[#09090B] transition-colors cursor-pointer"
                          >
                            {showAllVisuals
                              ? 'Show Fewer Screenshots'
                              : `Show All ${allImages.length} Screenshots (+${allImages.length - 4} more)`}
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                )}

                <p className="text-[11px] text-zinc-400 leading-relaxed pt-1">
                  Historical campaign metrics from verified client ad accounts; revenue figures reflect gross attributed sales and outcomes vary by market, offer, and budget.
                </p>
              </section>
            )}
          </div>

          {/* =================================================================
              3. STICKY BOTTOM FOOTER BAR
          ================================================================= */}
          <div className="shrink-0 px-3.5 sm:px-7 py-3 sm:py-4 bg-[#FAFAFA] border-t border-zinc-200 flex items-center justify-between gap-2.5 sm:gap-3">
            <span className="hidden sm:inline font-mono text-xs text-zinc-500">
              Case Study {formattedNumber} of {formattedTotal} · Managed by
              Zahidul Islam
            </span>

            <div className="flex items-center gap-2 sm:gap-2.5 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] sm:min-h-0 px-3 min-[375px]:px-4 py-2.5 rounded-xl bg-white hover:bg-zinc-100 border border-zinc-300 text-xs sm:text-sm font-display font-semibold text-zinc-700 transition-colors cursor-pointer shrink-0"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => {
                  trackCtaClick({
                    ctaText: 'Discuss a Similar Campaign',
                    ctaLocation: 'case_study_modal',
                  });
                  onClose();
                  onOpenBooking();
                }}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 min-[375px]:gap-2 px-3 min-[375px]:px-4 sm:px-5 py-2.5 rounded-xl bg-[#09090B] hover:bg-zinc-800 text-white text-[11.5px] min-[375px]:text-xs sm:text-sm font-display font-bold transition-colors cursor-pointer flex-1 sm:flex-initial whitespace-nowrap"
              >
                <span>Discuss a Similar Campaign</span>
                <ArrowRight className="w-3.5 h-3.5 min-[375px]:w-4 min-[375px]:h-4 shrink-0" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full-Screen Lightbox Overlay */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen campaign screenshot preview"
          className="fixed inset-0 z-[100000] bg-black/92 backdrop-blur-lg flex items-center justify-center p-3 sm:p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="mb-3 ml-auto px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-mono flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>Close Preview</span>
              <X className="w-3.5 h-3.5" />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              onError={(e) => {
                const target = e.currentTarget;
                target.onerror = null;
                target.src = buildCaseStudyFallbackSvg(
                  caseStudy.title,
                  caseStudy.primaryMetric
                );
              }}
              className="w-auto max-w-full max-h-[80dvh] object-contain rounded-2xl border border-white/15 bg-[#0B1644]"
            />
            <p className="mt-3 text-center text-xs font-mono text-zinc-300 px-2 max-w-2xl">
              {lightboxImage.caption}
            </p>
          </div>
        </div>
      )}
    </>,
    document.body
  );
};

export default CaseStudyDetailModal;
