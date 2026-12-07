import React, { useState, useRef } from 'react';
import {
  Search,
  Target,
  Rocket,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';

interface WorkProcessSectionProps {
  onOpenBooking?: () => void;
  onRequestAudit?: () => void;
}

const steps = [
  {
    stepNumber: '01',
    stage: 'AUDIT & TRACKING',
    title: 'Audit & Tracking Check',
    icon: Search,
    subtitle:
      'We review your offer, ad accounts, and website funnel to fix tracking gaps and stop wasted spend.',
    activities: [
      'Align on margins, services, and ideal buyers',
      'Identify wasted spend and account leaks',
      'Review landing pages, forms, and checkout',
      'Verify GA4, GTM, and Meta Pixel tracking',
    ],
    featured: false,
  },
  {
    stepNumber: '02',
    stage: 'STRATEGY & SETUP',
    title: 'Strategy & Account Build',
    icon: Target,
    subtitle:
      'Clean campaign architecture, high-intent targeting, and verified tracking built before launch day.',
    activities: [
      'Structure Search, Shopping, PMax, or Meta',
      'Build high-intent keywords and negatives',
      'Write clear ad copy matched to buyer intent',
      'Set up GA4, GTM, Pixel, and Conversions API',
    ],
    featured: false,
  },
  {
    stepNumber: '03',
    stage: 'OPTIMIZE & TEST',
    title: 'Optimization & Testing',
    icon: Rocket,
    subtitle:
      'Hands-on weekly testing to cut irrelevant traffic, refine bids, and scale what drives real leads.',
    activities: [
      'Prune wasteful queries and refine negatives',
      'Test fresh ad angles, creatives, and audiences',
      'Tune bids, schedules, devices, and locations',
      'Track CPL, lead quality, and store ROAS',
    ],
    featured: true,
  },
  {
    stepNumber: '04',
    stage: 'REPORT & GROW',
    title: 'Clear Reporting & Growth',
    icon: TrendingUp,
    subtitle:
      'Plain-English reporting on leads, calls, and sales, with practical next steps to scale steadily.',
    activities: [
      'Verify call, form, and order attribution',
      'Share clear, jargon-free monthly reports',
      'Scale budget into winning campaigns',
      'Plan practical next-month improvements',
    ],
    featured: false,
  },
];

export const WorkProcessSection: React.FC<WorkProcessSectionProps> = () => {
  const [activeProcessSlide, setActiveProcessSlide] = useState(0);
  const processSliderRef = useRef<HTMLDivElement>(null);

  const handleProcessScroll = () => {
    if (!processSliderRef.current) return;
    const container = processSliderRef.current;
    const cards = container.querySelectorAll<HTMLElement>('[data-process-card="true"]');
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
    setActiveProcessSlide(closestIndex);
  };

  const scrollToProcessSlide = (index: number) => {
    if (!processSliderRef.current) return;
    const container = processSliderRef.current;
    const cards = container.querySelectorAll<HTMLElement>('[data-process-card="true"]');
    const card = cards[index];
    if (card) {
      const containerRect = container.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      container.scrollTo({
        left: container.scrollLeft + (cardRect.left - containerRect.left),
        behavior: 'smooth',
      });
      setActiveProcessSlide(index);
    }
  };

  return (
    <section
      id="process"
      className="relative overflow-hidden scroll-mt-20 border-b border-zinc-200/80 bg-[#FAFAFA] text-[#09090B] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle Top Editorial Dot Matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-dot-matrix-light opacity-70 [mask-image:linear-gradient(to_bottom,#000_20%,transparent_100%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. CENTERED EDITORIAL HEADER */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <span className="dm-pill-light mb-4">
            How We Work Together
          </span>

          <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] tracking-[-0.03em] text-[#09090B]">
            <span className="block">A Clear Working Process.</span>
            <span className="font-serif italic font-normal text-[#09090B] block mt-1">
              Zero Guesswork.
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-600 max-w-2xl mx-auto">
            From our initial account audit to weekly optimization and
            plain-English reporting, you always know what is being tested, what
            is converting, and where your budget is going.
          </p>
        </div>

        {/* 2. ASYMMETRIC BENTO PROCESS GRID (Horizontal Swipe on Mobile, 7/5 and 5/7 on Desktop) */}
        <div
          ref={processSliderRef}
          onScroll={handleProcessScroll}
          className="flex sm:grid sm:grid-cols-1 lg:grid-cols-12 overflow-x-auto sm:overflow-x-visible snap-x snap-mandatory sm:snap-none scroll-pl-4 sm:scroll-pl-0 gap-3.5 sm:gap-6 items-stretch -mx-4 px-4 pb-2 sm:mx-0 sm:px-0 sm:pb-0 scrollbar-none slider-touch-track"
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            const featured = step.featured;
            const isWideCard = index === 0 || index === 3;

            const gridSpan = isWideCard ? 'lg:col-span-7' : 'lg:col-span-5';

            return (
              <article
                key={step.stepNumber}
                data-process-card="true"
                className={`group relative overflow-hidden w-[85vw] max-w-[345px] shrink-0 snap-start sm:w-auto sm:max-w-none sm:shrink ${gridSpan} lg:min-h-[396px] rounded-[24px] sm:rounded-[28px] border p-5 sm:p-8 lg:p-9 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  featured
                    ? 'bg-[#09090B] border-zinc-800 text-white shadow-[0_20px_50px_-15px_rgba(9,9,11,0.35)]'
                    : 'bg-white border-zinc-200/90 hover:border-zinc-400 text-[#09090B] shadow-[0_12px_32px_-10px_rgba(9,9,11,0.05)]'
                }`}
              >
                {/* TOP ROW: STAGE NUMBER & ICON */}
                <div className="flex items-start justify-between gap-4 mb-5 sm:mb-7 lg:mb-8">
                  <div>
                    <span
                      className={`text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.16em] sm:tracking-[0.18em] font-semibold ${
                        featured ? 'text-lime-400' : 'text-emerald-700'
                      }`}
                    >
                      Stage {step.stepNumber} · {step.stage}
                    </span>

                    <span
                      className={`block mt-1 font-display font-extrabold text-4xl sm:text-6xl leading-none tracking-tighter tabular-nums ${
                        featured ? 'text-white/20' : 'text-zinc-900/12'
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                  </div>

                  <div
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl border flex items-center justify-center transition-colors shrink-0 ${
                      featured
                        ? 'bg-white/10 border-white/15 text-lime-400 group-hover:bg-white group-hover:text-[#09090B]'
                        : 'bg-zinc-100 border-zinc-200 text-[#09090B] group-hover:bg-[#09090B] group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                  </div>
                </div>

                {/* BOTTOM ROW: TITLE, SUBTITLE & KEY DELIVERABLES */}
                <div
                  className={`grid grid-cols-1 sm:grid-cols-12 ${
                    isWideCard
                      ? 'gap-5 sm:gap-7 lg:gap-8 items-start'
                      : 'gap-5 sm:gap-7 lg:grid-cols-1 lg:gap-6 items-start'
                  }`}
                >
                  <div className={isWideCard ? 'sm:col-span-6' : 'sm:col-span-6 lg:col-span-1'}>
                    <h3
                      className={`font-display font-bold text-xl sm:text-[1.45rem] lg:text-[1.55rem] tracking-tight leading-[1.2] ${
                        featured ? 'text-white' : 'text-[#09090B]'
                      }`}
                    >
                      {step.title}
                    </h3>

                    <p
                      className={`mt-2.5 sm:mt-3 text-[13px] sm:text-sm leading-[1.65] max-w-[38ch] ${
                        featured ? 'text-zinc-300' : 'text-zinc-600'
                      }`}
                    >
                      {step.subtitle}
                    </p>
                  </div>

                  <div className={isWideCard ? 'sm:col-span-6' : 'sm:col-span-6 lg:col-span-1'}>
                    <span
                      className={`block mb-2.5 sm:mb-3 text-[10.5px] font-mono uppercase tracking-[0.16em] font-semibold ${
                        featured ? 'text-zinc-400' : 'text-zinc-500'
                      }`}
                    >
                      Key Deliverables
                    </span>

                    <div className="space-y-2.5 sm:space-y-3">
                      {step.activities.map((activity, i) => (
                        <div key={i} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-[2px] ${
                              featured ? 'text-lime-400' : 'text-emerald-600'
                            }`}
                          />
                          <span
                            className={`text-[13px] sm:text-[13.5px] leading-[1.45] ${
                              featured ? 'text-zinc-200' : 'text-zinc-700'
                            }`}
                          >
                            {activity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile Swipe Navigation & Pagination Indicators */}
        <div className="sm:hidden pt-3 flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-zinc-600">
            <span className="font-bold text-[#09090B]">
              0{activeProcessSlide + 1}
            </span>
            <span>/</span>
            <span>0{steps.length}</span>
            <span className="ml-1">· Swipe process</span>
          </div>

          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Process stages pagination"
          >
            {steps.map((st, i) => (
              <button
                key={st.stepNumber}
                type="button"
                onClick={() => scrollToProcessSlide(i)}
                aria-label={`Go to stage ${i + 1}`}
                aria-selected={activeProcessSlide === i}
                className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                  activeProcessSlide === i
                    ? 'w-5 bg-[#09090B]'
                    : 'w-1.5 bg-zinc-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkProcessSection;
