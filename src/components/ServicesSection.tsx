import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'motion/react';
import { SERVICES, ServiceItem } from '../data/services';
import { trackCtaClick, trackServiceClick } from '../utils/tracking';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Search,
  Share2,
  ShoppingBag,
  Target,
  Activity,
  BarChart3,
  X,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { scrollToSection } from '../utils/scroll';
import { useBodyScrollLock } from '../utils/bodyScrollLock';
import { OFFICIAL_CREDENTIALS } from '../data/credentials';

interface ServicesSectionProps {
  onOpenBooking: () => void;
  onSelectCaseStudyBySlug: (slug: string) => void;
  onSelectServiceForInquiry?: (serviceName: string) => void;
}

const SERVICE_META = [
  {
    eyebrow: 'Paid Search Acquisition',
    logo: '/logos/google-ads.svg',
    accentBorder: 'group-hover:border-emerald-400/45',
    badgeBg: 'bg-emerald-500/12 border-emerald-400/25 text-emerald-300',
    icon: Search,
  },
  {
    eyebrow: 'Social Demand & Lead Funnels',
    logo: '/logos/meta-ads.svg',
    accentBorder: 'group-hover:border-sky-400/45',
    badgeBg: 'bg-sky-500/12 border-sky-400/25 text-sky-300',
    icon: Share2,
  },
  {
    eyebrow: 'eCommerce Feed & Catalog Scaling',
    logo: '/logos/google-merchant.svg',
    accentBorder: 'group-hover:border-amber-400/45',
    badgeBg: 'bg-amber-500/12 border-amber-400/25 text-amber-300',
    icon: ShoppingBag,
  },
  {
    eyebrow: 'High-Intent Local & Service Leads',
    logo: '/logos/google-ads.svg',
    accentBorder: 'group-hover:border-teal-400/45',
    badgeBg: 'bg-teal-500/12 border-teal-400/25 text-teal-300',
    icon: Target,
  },
  {
    eyebrow: 'Server-Side Measurement Architecture',
    logo: '/logos/google-tag-manager.svg',
    accentBorder: 'group-hover:border-violet-400/45',
    badgeBg: 'bg-violet-500/12 border-violet-400/25 text-violet-300',
    icon: Activity,
  },
  {
    eyebrow: 'Account Diagnostics & Restructuring',
    logo: '/logos/google-analytics.svg',
    accentBorder: 'group-hover:border-emerald-400/45',
    badgeBg: 'bg-emerald-500/12 border-emerald-400/25 text-emerald-300',
    icon: BarChart3,
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenBooking,
  onSelectCaseStudyBySlug,
  onSelectServiceForInquiry,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedServiceIndex, setSelectedServiceIndex] = useState<
    number | null
  >(null);
  const [activeServiceSlide, setActiveServiceSlide] = useState(0);
  const serviceModalContentRef = useRef<HTMLDivElement>(null);
  const servicesSliderRef = useRef<HTMLDivElement>(null);

  const handleServicesScroll = () => {
    if (!servicesSliderRef.current) return;
    const container = servicesSliderRef.current;
    const cards = container.querySelectorAll<HTMLElement>('[data-service-card="true"]');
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
    setActiveServiceSlide(closestIndex);
  };

  const scrollToServiceSlide = (index: number) => {
    if (!servicesSliderRef.current) return;
    const container = servicesSliderRef.current;
    const cards = container.querySelectorAll<HTMLElement>('[data-service-card="true"]');
    const card = cards[index];
    if (card) {
      const containerRect = container.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      container.scrollTo({
        left: container.scrollLeft + (cardRect.left - containerRect.left),
        behavior: 'smooth',
      });
      setActiveServiceSlide(index);
    }
  };

  // Reset modal scroll position to top whenever service changes
  useEffect(() => {
    if (serviceModalContentRef.current) {
      serviceModalContentRef.current.scrollTop = 0;
    }
  }, [selectedServiceIndex]);

  const selectedService: ServiceItem | null =
    selectedServiceIndex !== null ? SERVICES[selectedServiceIndex] : null;

  const handleNextService = useCallback(() => {
    setSelectedServiceIndex((current) => {
      if (current === null) return null;
      return (current + 1) % SERVICES.length;
    });
  }, []);

  const handlePrevService = useCallback(() => {
    setSelectedServiceIndex((current) => {
      if (current === null) return null;
      return (current - 1 + SERVICES.length) % SERVICES.length;
    });
  }, []);

  // Keyboard Navigation
  useEffect(() => {
    if (selectedServiceIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedServiceIndex(null);
      }
      if (e.key === 'ArrowRight') {
        handleNextService();
      }
      if (e.key === 'ArrowLeft') {
        handlePrevService();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedServiceIndex, handleNextService, handlePrevService]);

  const isModalOpen = selectedServiceIndex !== null;
  useBodyScrollLock(isModalOpen);

  const handleInquireFromModal = (serviceTitle: string) => {
    setSelectedServiceIndex(null);
    if (onSelectServiceForInquiry) {
      onSelectServiceForInquiry(serviceTitle);
    }
    scrollToSection('contact');
  };

  return (
    <section
      id="services"
      className="relative py-16 sm:py-20 lg:py-24 bg-[#06070B] text-white border-y border-white/[0.08] scroll-mt-20 overflow-hidden"
    >
      {/* Subtle Architectural Matrix & Radial Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-dot-matrix-dark opacity-60 [mask-image:linear-gradient(to_bottom,#000_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[920px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.10)_0%,rgba(56,189,248,0.06)_45%,transparent_75%)] blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ===================================================================
            1. EDITORIAL SECTION HEADER
        =================================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mx-auto text-center mb-10 sm:mb-12"
        >
          <span className="dm-pill-dark mb-4">
            How We Can Work Together
          </span>

          <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.5rem] text-white tracking-[-0.03em] leading-[1.08]">
            <span className="block">Ads That Drive Growth.</span>
            <span className="block mt-1 font-serif italic font-normal text-white">
              Tracking That Proves It.
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Whether you are launching campaigns from scratch, auditing an
            account that is wasting budget, fixing broken GA4 and Meta CAPI
            tracking, or looking for hands-on monthly management - every
            engagement is built around your goals.
          </p>
        </motion.div>

        {/* ===================================================================
            2. ARCHITECTURAL 6-CARD SERVICE SPECIFICATION (Horizontal Swipe on Mobile, Grid on Tablet/Desktop)
        =================================================================== */}
        <motion.div
          ref={servicesSliderRef}
          onScroll={handleServicesScroll}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex sm:grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 overflow-x-auto sm:overflow-x-visible snap-x snap-mandatory sm:snap-none scroll-pl-4 sm:scroll-pl-0 gap-3.5 sm:gap-6 lg:gap-7 items-stretch -mx-4 px-4 pb-2 sm:mx-0 sm:px-0 sm:pb-0 scrollbar-none slider-touch-track"
        >
          {SERVICES.map((service, idx) => {
            const meta = SERVICE_META[idx % SERVICE_META.length];
            const Icon = meta.icon;

            return (
              <article
                key={service.id}
                data-service-card="true"
                onClick={() => {
                  trackServiceClick({
                    serviceName: service.title,
                    servicePosition: idx + 1,
                  });
                  setSelectedServiceIndex(idx);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    trackServiceClick({
                      serviceName: service.title,
                      servicePosition: idx + 1,
                    });
                    setSelectedServiceIndex(idx);
                  }
                }}
                aria-label={`Explore service: ${service.title}`}
                className={`group relative w-[86vw] min-[375px]:w-[84vw] max-w-[340px] shrink-0 snap-start self-stretch sm:w-auto sm:max-w-none sm:shrink sm:h-full rounded-[24px] sm:rounded-[26px] bg-[#0C0F17] hover:bg-[#101420] border border-white/10 ${meta.accentBorder} p-4 min-[375px]:p-5 sm:px-7 sm:py-7 flex flex-col justify-between cursor-pointer transition-all duration-300 hover:-translate-y-1 shadow-[0_18px_45px_-18px_rgba(0,0,0,0.65)]`}
              >
                <div>
                  {/* Top Bar: Numbering, Platform Logo & Verified Proof Pill */}
                  <div className="min-h-[2.75rem] sm:min-h-0 flex items-center justify-between gap-2 pb-3.5 sm:pb-4.5 mb-3.5 sm:mb-4.5 border-b border-white/[0.08]">
                    <div className="flex items-center gap-2 min-[375px]:gap-2.5 min-w-0">
                      <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#09090B] transition-colors shrink-0">
                        <Icon className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[9.5px] sm:text-[10px] uppercase tracking-normal min-[375px]:tracking-wider sm:tracking-widest text-zinc-400 truncate">
                          Service {service.number} / 06
                        </span>
                        <span className="block font-serif italic text-[11px] sm:text-xs text-zinc-300 truncate">
                          {meta.eyebrow}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border font-mono text-[9.5px] sm:text-[10px] font-semibold shrink-0 whitespace-nowrap ${meta.badgeBg}`}
                    >
                      {service.proof.metric}
                    </span>
                  </div>

                  {/* Service Title */}
                  <h3 className="font-display font-bold text-lg sm:text-[22px] text-white tracking-[-0.02em] leading-snug line-clamp-2 min-h-[3.125rem] sm:min-h-0">
                    {service.title}
                  </h3>

                  {/* Supporting Description */}
                  <p className="mt-2 sm:mt-2.5 text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-3 min-h-[3.75rem] sm:min-h-0">
                    {service.shortDescription}
                  </p>

                  {/* Core Capabilities Checklist */}
                  <div className="mt-3.5 sm:mt-4.5 pt-3.5 sm:pt-4 border-t border-white/[0.06] space-y-2 min-h-[8.25rem] sm:min-h-0">
                    {service.coreCapabilities.slice(0, 3).map((cap) => (
                      <div
                        key={cap}
                        className="flex items-start gap-2 sm:gap-2.5 text-xs sm:text-[13px] text-zinc-300 leading-snug"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer: Technologies & Explore Service Button */}
                <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-white/[0.08] flex items-center justify-between gap-2.5 sm:gap-3 shrink-0">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <img
                      src={meta.logo}
                      alt=""
                      aria-hidden="true"
                      width={15}
                      height={15}
                      loading="lazy"
                      decoding="async"
                      className="w-3.5 h-3.5 object-contain shrink-0"
                    />
                    <span className="font-mono text-[10.5px] sm:text-[11px] text-zinc-400 truncate">
                      {service.technologies.slice(0, 2).join(' · ')}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 rounded-xl bg-white/[0.06] group-hover:bg-white text-white group-hover:text-[#09090B] font-display font-bold text-[11.5px] sm:text-xs border border-white/10 group-hover:border-white transition-all shrink-0 whitespace-nowrap">
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </article>
            );
          })}
        </motion.div>

        {/* Mobile Swipe Navigation & Pagination Indicators */}
        <div className="sm:hidden pt-3 flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-zinc-400">
            <span className="font-bold text-white">
              0{activeServiceSlide + 1}
            </span>
            <span>/</span>
            <span>0{SERVICES.length}</span>
            <span className="ml-1">· Swipe services</span>
          </div>

          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Services pagination"
          >
            {SERVICES.map((svc, i) => (
              <button
                key={svc.id}
                type="button"
                onClick={() => scrollToServiceSlide(i)}
                aria-label={`Go to service ${i + 1}`}
                aria-selected={activeServiceSlide === i}
                className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                  activeServiceSlide === i
                    ? 'w-5 bg-lime-400'
                    : 'w-1.5 bg-zinc-700'
                }`}
              />
            ))}
          </div>
        </div>

        {/* ===================================================================
            3. BOTTOM CUSTOM SCOPE & CONSULTATION STRIP
        =================================================================== */}
        <div className="mt-10 sm:mt-12 rounded-[24px] bg-[#0C0F17] border border-white/10 p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-emerald-400 shrink-0 hidden sm:flex">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base sm:text-lg text-white">
                Looking for a Specific Service or Combined Setup?
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-2xl">
                Engage me for a one-time campaign build, full account audit,
                GA4 and GTM tracking installation, or monthly management tailored
                to your goals.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              trackCtaClick({
                ctaText: 'Inquire About Services',
                ctaLocation: 'services_section',
              });
              onOpenBooking();
            }}
            className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-zinc-100 text-[#09090B] font-display font-bold text-xs sm:text-sm transition-all duration-200 motion-safe:hover:-translate-y-0.5 cursor-pointer shrink-0 shadow-lg w-full sm:w-auto"
          >
            <span>Inquire About Services</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      {/* ===================================================================
          4. REFINED SERVICE DETAIL POPUP / MODAL
      =================================================================== */}
      {selectedService &&
        selectedServiceIndex !== null &&
        typeof document !== 'undefined' &&
        (() => {
          const activeMeta =
            SERVICE_META[selectedServiceIndex % SERVICE_META.length];
          const ActiveServiceIcon = activeMeta.icon;

          return createPortal(
            <div
              className="fixed inset-0 z-[99999] flex items-center justify-center p-2 sm:p-5 lg:p-6 overflow-hidden"
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedService.title} service details`}
            >
              {/* Backdrop */}
              <div
                className="fixed inset-0 bg-black/82 backdrop-blur-md cursor-pointer touch-none"
                onClick={() => setSelectedServiceIndex(null)}
                aria-label="Close service modal backdrop"
              />

              {/* Editorial Modal Container (High-Contrast Light Dossier with Dark Architectural Header) */}
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1, y: 0 }
                    : { opacity: 0, scale: 0.97, y: 12 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
                data-service-modal="true"
                data-lenis-prevent="true"
                className="relative z-10 w-full max-w-4xl max-h-[94dvh] sm:max-h-[90vh] flex flex-col rounded-[22px] sm:rounded-[30px] bg-white text-[#09090B] border border-zinc-200 shadow-[0_32px_95px_rgba(0,0,0,0.7)] overflow-hidden overscroll-contain"
              >
                {/* 1. STICKY TOP NAVIGATION BAR */}
                <div className="shrink-0 flex items-center justify-between gap-2 sm:gap-3 px-3.5 sm:px-7 py-3 sm:py-3.5 bg-[#090B10] text-white border-b border-white/10 z-20">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="px-2.5 sm:px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-mono text-[11px] sm:text-xs font-bold text-emerald-300 shrink-0 tabular-nums">
                      Service {selectedService.number} / 06
                    </span>
                    <span className="hidden min-[420px]:inline font-serif italic text-xs sm:text-sm text-zinc-300 truncate">
                      {activeMeta.eyebrow}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrevService}
                      className="inline-flex items-center justify-center gap-1 w-9 h-9 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-xs font-mono text-zinc-200 hover:text-white transition-colors cursor-pointer"
                      title="Previous Service (Arrow Left)"
                      aria-label="Previous Service"
                    >
                      <ChevronLeft className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                      <span className="hidden sm:inline">Prev</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNextService}
                      className="inline-flex items-center justify-center gap-1 w-9 h-9 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-xs font-mono text-zinc-200 hover:text-white transition-colors cursor-pointer"
                      title="Next Service (Arrow Right)"
                      aria-label="Next Service"
                    >
                      <span className="hidden sm:inline">Next</span>
                      <ChevronRight className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedServiceIndex(null)}
                      className="w-9 h-9 flex items-center justify-center rounded-full bg-white/[0.08] hover:bg-white text-zinc-200 hover:text-[#09090B] border border-white/15 transition-colors cursor-pointer ml-0.5 sm:ml-1"
                      title="Close Modal (Escape)"
                      aria-label="Close service modal"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 2. SCROLLABLE MODAL BODY */}
                <div
                  ref={serviceModalContentRef}
                  data-lenis-prevent="true"
                  className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y p-4 sm:p-7 lg:p-8 space-y-5 sm:space-y-6 [-webkit-overflow-scrolling:touch]"
                >
                  {/* Hero Header inside Modal */}
                  <div className="rounded-[20px] sm:rounded-[24px] bg-[#0B0D14] text-white p-5 sm:p-7 lg:p-8 border border-zinc-900 relative overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-dot-matrix-dark opacity-30 [mask-image:radial-gradient(ellipse_70%_70%_at_90%_15%,#000_10%,transparent_80%)]"
                    />

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5 sm:mb-4">
                        <div className="inline-flex items-center gap-2.5">
                          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/[0.06] border border-white/12 flex items-center justify-center text-emerald-300 shrink-0">
                            <ActiveServiceIcon className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                          </span>
                          <div className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-xs font-mono uppercase tracking-[0.12em] text-emerald-400">
                            <Sparkles className="w-3.5 h-3.5 shrink-0" />
                            <span>Zahidul Islam · Direct Specialist Service</span>
                          </div>
                        </div>

                        <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10">
                          <img
                            src={activeMeta.logo}
                            alt=""
                            aria-hidden="true"
                            width={14}
                            height={14}
                            loading="lazy"
                            decoding="async"
                            className="w-3.5 h-3.5 object-contain shrink-0"
                          />
                          <span className="font-mono text-[11px] text-zinc-200">
                            {selectedService.proof.metric}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-display font-bold text-xl min-[390px]:text-2xl sm:text-3xl lg:text-[2.2rem] text-white tracking-[-0.025em] leading-[1.15] [text-wrap:balance]">
                        {selectedService.title}
                      </h3>

                      <p className="mt-2.5 text-[13.5px] sm:text-base font-medium text-emerald-300 leading-snug">
                        {selectedService.categoryHeadline}
                      </p>

                      <p className="mt-3 text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-3xl">
                        {selectedService.detailedOverview}
                      </p>

                      {/* Key Outcomes Strip */}
                      {selectedService.keyOutcomes.length > 0 && (
                        <div className="mt-4 sm:mt-5 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {selectedService.keyOutcomes.map((outcome) => (
                            <div
                              key={outcome}
                              className="flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/[0.08] px-3 py-2 text-xs font-medium text-zinc-200"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0" />
                              <span className="truncate">{outcome}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Tools & Platforms Pills */}
                      <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center gap-1.5 sm:gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 mr-1">
                          Platforms &amp; Tools:
                        </span>
                        {selectedService.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/10 font-mono text-[10.5px] sm:text-[11px] text-zinc-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Two-Column Breakdown: What I Do & What You'll Receive */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                    {/* What I Do */}
                    <div className="rounded-[20px] sm:rounded-[22px] bg-[#FAFAFA] border border-zinc-200/90 p-4 sm:p-6">
                      <div className="flex items-center justify-between mb-3.5 sm:mb-4 pb-3 border-b border-zinc-200/80">
                        <h4 className="font-display font-bold text-base sm:text-lg text-[#09090B]">
                          What I Do
                        </h4>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                          Execution Scope
                        </span>
                      </div>

                      <ul className="space-y-2.5 sm:space-y-3">
                        {selectedService.coreCapabilities.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* What You'll Receive */}
                    <div className="rounded-[20px] sm:rounded-[22px] bg-[#FAFAFA] border border-zinc-200/90 p-4 sm:p-6">
                      <div className="flex items-center justify-between mb-3.5 sm:mb-4 pb-3 border-b border-zinc-200/80">
                        <h4 className="font-display font-bold text-base sm:text-lg text-[#09090B]">
                          What You&apos;ll Receive
                        </h4>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                          Client Deliverables
                        </span>
                      </div>

                      <ul className="space-y-2.5 sm:space-y-3">
                        {selectedService.deliverables.map((item, idx) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="w-5 h-5 rounded-md bg-white border border-zinc-200/90 font-mono text-[10px] font-bold text-[#09090B] flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Step-by-Step Execution Approach */}
                  {selectedService.strategicApproach.length > 0 && (
                    <div className="rounded-[20px] sm:rounded-[22px] bg-[#FAFAFA] border border-zinc-200/90 p-4 sm:p-6">
                      <div className="flex items-center justify-between mb-3.5 sm:mb-4 pb-3 border-b border-zinc-200/80">
                        <h4 className="font-display font-bold text-base sm:text-lg text-[#09090B]">
                          How Implementation Works
                        </h4>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                          4-Step Approach
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {selectedService.strategicApproach.map((step, idx) => (
                          <div
                            key={step}
                            className="p-3.5 rounded-xl bg-white border border-zinc-200/80 flex items-start gap-3"
                          >
                            <span className="font-mono text-[11px] font-bold text-emerald-700 shrink-0 mt-0.5 tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                              {step}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Relevant Campaign Result & Related Case Study Link */}
                  {selectedService.proof && (
                    <div className="rounded-[20px] sm:rounded-[22px] bg-emerald-50/70 border border-emerald-200/90 p-4 sm:p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3.5">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{selectedService.proof.label}</span>
                        </span>

                        {selectedService.relatedCaseStudySlugs?.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              const slug =
                                selectedService.relatedCaseStudySlugs[0];
                              setSelectedServiceIndex(null);
                              onSelectCaseStudyBySlug(slug);
                            }}
                            className="group w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#09090B] hover:bg-zinc-800 text-white font-display font-bold text-xs transition-all duration-200 motion-safe:hover:-translate-y-0.5 cursor-pointer shrink-0"
                          >
                            <span>Inspect Related Case Study</span>
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                          </button>
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-6">
                        <div className="shrink-0">
                          <div className="font-display font-extrabold text-2xl sm:text-4xl text-[#09090B] tracking-tight">
                            {selectedService.proof.metric}
                          </div>
                          <div className="text-xs font-semibold text-emerald-900 mt-0.5">
                            {selectedService.proof.title}
                          </div>
                        </div>

                        <div className="hidden sm:block w-px h-12 bg-emerald-300/70" />

                        <div className="flex-1 min-w-0">
                          <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed">
                            {selectedService.proof.description}
                          </p>
                          <p className="text-[11px] text-zinc-500 mt-1.5">
                            {selectedService.proof.note}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Challenges Addressed & Ideal Client Fit */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
                    <div className="lg:col-span-7 rounded-[20px] sm:rounded-[22px] bg-[#FAFAFA] border border-zinc-200/90 p-4 sm:p-6">
                      <h4 className="font-display font-bold text-base sm:text-lg text-[#09090B] mb-3.5">
                        Common Challenges This Service Solves
                      </h4>
                      <div className="space-y-2.5">
                        {selectedService.businessChallenges
                          .slice(0, 4)
                          .map((challenge, idx) => (
                            <div
                              key={challenge}
                              className="p-3 rounded-xl bg-white border border-zinc-200/80 flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 leading-relaxed"
                            >
                              <span className="font-mono text-[10px] font-bold text-zinc-400 shrink-0 mt-0.5 tabular-nums">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span>{challenge}</span>
                            </div>
                          ))}
                      </div>
                    </div>

                    <div className="lg:col-span-5 rounded-[20px] sm:rounded-[22px] bg-[#FAFAFA] border border-zinc-200/90 p-4 sm:p-6 flex flex-col justify-between gap-4">
                      <div>
                        <h4 className="font-display font-bold text-base sm:text-lg text-[#09090B] mb-2.5">
                          Best Suited For
                        </h4>
                        <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                          {selectedService.targetAudience}
                        </p>
                      </div>

                      <div className="pt-3.5 border-t border-zinc-200/80">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-2.5">
                          Working Standards
                        </span>
                        <ul className="space-y-2">
                          {selectedService.clientExpectations.map((exp) => (
                            <li
                              key={exp}
                              className="flex items-start gap-2 text-xs text-zinc-700 leading-relaxed"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{exp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Honest Expectations Box */}
                  <div className="rounded-[18px] sm:rounded-[20px] bg-zinc-100/80 border border-zinc-200/90 p-4 sm:p-5 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      <strong className="text-[#09090B]">
                        Transparent Collaboration:
                      </strong>{' '}
                      Available as a one-time setup or ongoing monthly management.
                      While no ethical specialist can guarantee a fixed number of
                      leads, sales, or ROAS - because outcomes depend on market
                      demand, offer, pricing, and budget - you receive direct senior
                      execution, clean conversion tracking, and disciplined
                      optimization.
                    </p>
                  </div>
                </div>

                {/* 3. STICKY MODAL FOOTER BAR */}
                <div className="shrink-0 px-3.5 sm:px-7 py-3 sm:py-4 bg-[#FAFAFA] border-t border-zinc-200 flex items-center justify-between gap-2.5 sm:gap-3">
                  <span className="hidden sm:inline font-mono text-xs text-zinc-500 truncate">
                    Direct execution by {OFFICIAL_CREDENTIALS.brandName} ·{' '}
                    {OFFICIAL_CREDENTIALS.freelancerStatus} (
                    {OFFICIAL_CREDENTIALS.upworkJssShort} Upwork JSS)
                  </span>

                  <div className="flex items-center gap-2 sm:gap-2.5 w-full sm:w-auto justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedServiceIndex(null)}
                      className="min-h-[44px] sm:min-h-0 px-4 py-2.5 rounded-xl bg-white hover:bg-zinc-100 border border-zinc-300 text-xs sm:text-sm font-display font-semibold text-zinc-700 transition-colors cursor-pointer shrink-0"
                    >
                      Close
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        trackCtaClick({
                          ctaText: `Inquire About ${selectedService.title}`,
                          ctaLocation: 'service_detail_modal',
                        });
                        handleInquireFromModal(selectedService.title);
                      }}
                      className="group min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[#09090B] hover:bg-zinc-800 text-white text-xs sm:text-sm font-display font-bold transition-all duration-200 motion-safe:hover:-translate-y-0.5 cursor-pointer flex-1 sm:flex-initial whitespace-nowrap"
                    >
                      <span>
                        Inquire About{' '}
                        <span className="hidden sm:inline">
                          {selectedService.title}
                        </span>
                        <span className="sm:hidden">This Service</span>
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>,
            document.body
          );
        })()}
    </section>
  );
};

export default ServicesSection;
