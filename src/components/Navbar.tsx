import React, { useEffect, useState, useRef } from 'react';
import { trackCtaClick } from '../utils/tracking';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ShieldCheck,
  UserRound,
  BriefcaseBusiness,
  MessageSquareQuote,
  ChartNoAxesCombined,
  Workflow,
  HelpCircle,
  Mail,
  Sparkles,
  ChevronUp,
  X,
} from 'lucide-react';
import { getNavbarOffset, scrollToSection } from '../utils/scroll';
import { CASE_STUDIES_PATH, type AppRoute } from '../utils/routing';
import { OFFICIAL_CREDENTIALS } from '../data/credentials';
import { BRAND_LOGO_CONFIG, BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentRoute?: AppRoute;
  onNavigate?: (href: string) => void;
  onOpenBooking: () => void;
  onOpenContact: () => void;
}

const dockLinksLeft = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
];

const dockLinksRight = [
  { label: 'Case Studies', href: CASE_STUDIES_PATH },
];

const moreMenuLinks = [
  {
    label: 'About Zahidul Islam',
    subtitle: '5+ years experience & verified record',
    href: '#about',
    icon: UserRound,
  },
  {
    label: 'Campaign Results',
    subtitle: '12 verified Google & Meta Ads cases',
    href: CASE_STUDIES_PATH,
    icon: ChartNoAxesCombined,
  },
  {
    label: 'Core Services',
    subtitle: 'Google Ads, Meta Ads, GA4 & GTM',
    href: '#services',
    icon: BriefcaseBusiness,
  },
  {
    label: 'Client Testimonials',
    subtitle: `${OFFICIAL_CREDENTIALS.fiverrReviewsLabel} & ${OFFICIAL_CREDENTIALS.upworkJssShort} Upwork JSS`,
    href: '#reviews',
    icon: MessageSquareQuote,
  },
  {
    label: 'Our Work Process',
    subtitle: '4-step transparent execution',
    href: '#process',
    icon: Workflow,
  },
  {
    label: 'Frequently Asked Questions',
    subtitle: 'Honest answers before we start',
    href: '#faq',
    icon: HelpCircle,
  },
  {
    label: 'Contact & Inquiry',
    subtitle: 'Share project details or WhatsApp',
    href: '#contact',
    icon: Mail,
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute = 'home',
  onNavigate,
  onOpenBooking,
}) => {
  const [moreOpen, setMoreOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSection, setActiveSection] = useState(
    currentRoute === 'case-studies' ? CASE_STUDIES_PATH : '#home'
  );

  const isCaseStudiesPage = currentRoute === 'case-studies';
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const navTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isProgrammaticScrollRef = useRef(false);

  useEffect(() => {
    setActiveSection(isCaseStudiesPage ? '#portfolio-grid' : '#home');
    setMoreOpen(false);
  }, [currentRoute, isCaseStudiesPage]);

  useEffect(() => {
    const trackedSections = isCaseStudiesPage
      ? ['#portfolio-grid', '#reviews', '#contact']
      : [
          '#home',
          '#about',
          '#case-studies',
          '#services',
          '#process',
          '#reviews',
          '#faq',
          '#contact',
        ];

    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 40);
      setShowBackToTop(y > 520);

      if (isProgrammaticScrollRef.current) return;

      const navOffset = getNavbarOffset();
      const activationPoint = navOffset + 140;
      let currentSection = isCaseStudiesPage ? CASE_STUDIES_PATH : '#home';

      for (const href of trackedSections) {
        const element = document.getElementById(href.slice(1));
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= activationPoint && rect.bottom > navOffset) {
          currentSection = href;
        }
      }

      setActiveSection((prev) => (prev === currentSection ? prev : currentSection));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentRoute]);

  useEffect(() => {
    if (!moreOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [moreOpen]);

  const handleNavigate = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    href: string
  ) => {
    if (
      href.startsWith('/') &&
      (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
    ) {
      return;
    }

    e.preventDefault();
    isProgrammaticScrollRef.current = true;
    setActiveSection(
      href === '/' ? '#home' : href.startsWith('/#') ? href.slice(1) : href
    );
    setMoreOpen(false);

    if (onNavigate) {
      onNavigate(href);
    } else {
      scrollToSection(href);
    }

    if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
    navTimeoutRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 850);
  };

  const handleBackToTop = () => {
    isProgrammaticScrollRef.current = true;
    setMoreOpen(false);
    scrollToSection('#home');
    if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
    navTimeoutRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 850);
  };

  return (
    <>
      {/* ===================================================================
          1. MINIMAL TOP BRAND HEADER (Design Monks Top Wordmark Bar)
      =================================================================== */}
      <header
        id="site-navbar"
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-2 bg-[#06070B]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.2)]'
            : 'py-2.5 sm:py-3 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-2.5 min-[375px]:px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-1.5 min-[360px]:gap-2 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-4">
          {/* Left: Live Availability Pill (Desktop) */}
          <div className="hidden md:flex items-center justify-self-start gap-2 text-xs text-zinc-300 min-w-0">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-lime-400" />
            </span>
            <span className="font-medium text-zinc-200 whitespace-nowrap">Zahidul Islam</span>
            <span className="text-zinc-600">·</span>
            <span className="text-zinc-400 font-mono text-[11px] truncate">Performance &amp; Analytics Specialist</span>
          </div>

          {/* Center (Desktop) / Left (Mobile): Signature Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => handleNavigate(e, '/')}
            aria-label={`${BRAND_LOGO_CONFIG.brandText} - Home`}
            className="group flex items-center shrink-0 md:justify-self-center focus:outline-none transition-opacity hover:opacity-90"
          >
            <BrandLogo className="h-[15px] min-[375px]:h-[17px] min-[410px]:h-[19px] sm:h-[24px] w-auto" />
          </a>

          {/* Center (Mobile Only): Existing Top Rated Badge */}
          <div
            data-testid="mobile-top-rated-badge"
            className="sm:hidden inline-flex items-center justify-center gap-1 min-[420px]:gap-1.5 px-1.5 min-[360px]:px-2 min-[390px]:px-2.5 py-1 min-[375px]:py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-[8.5px] min-[360px]:text-[9px] min-[375px]:text-[9.5px] min-[390px]:text-[10px] min-[420px]:text-[10.5px] font-medium text-zinc-200 leading-none select-none min-w-0"
          >
            <ShieldCheck className="w-2.5 h-2.5 min-[375px]:w-3 min-[375px]:h-3 text-lime-400 shrink-0" />
            <span className="truncate">{OFFICIAL_CREDENTIALS.freelancerStatus}</span>
          </div>

          {/* Right: Non-Clickable Trust Badge (Desktop/Tablet) & Direct Call Trigger */}
          <div className="flex items-center shrink-0 md:justify-self-end gap-2.5">
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-medium text-zinc-200 select-none">
              <ShieldCheck className="w-3.5 h-3.5 text-lime-400 shrink-0" />
              <span>{OFFICIAL_CREDENTIALS.freelancerStatus}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                trackCtaClick({ ctaText: 'Book Call', ctaLocation: 'navbar_top' });
                onOpenBooking();
              }}
              className="inline-flex items-center gap-1 min-[375px]:gap-1.5 px-2 min-[375px]:px-2.5 sm:px-3.5 py-1 min-[375px]:py-1.5 rounded-full bg-white text-[#09090B] hover:bg-zinc-100 text-[10px] min-[375px]:text-[11px] sm:text-xs font-sans font-semibold tracking-[-0.005em] transition-all cursor-pointer shadow-sm whitespace-nowrap shrink-0"
            >
              <span>Book Call</span>
              <ArrowUpRight className="w-2.5 h-2.5 min-[375px]:w-3 min-[375px]:h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
            </button>
          </div>
        </div>
      </header>

      {/* ===================================================================
          2. FLOATING "↑ BACK TO TOP" PILL (Design Monks Bottom-Left Pill)
      =================================================================== */}
      <button
        type="button"
        onClick={handleBackToTop}
        aria-label="Back to top"
        className={`fixed bottom-5 left-5 z-40 hidden lg:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#09090D] hover:bg-[#14141B] text-white text-xs font-sans font-medium tracking-[-0.005em] border border-white/15 shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition-all duration-300 cursor-pointer ${
          showBackToTop
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-8 opacity-0 pointer-events-none'
        }`}
      >
        <span className="w-4 h-4 rounded-full bg-white text-[#09090D] flex items-center justify-center">
          <ArrowUp className="w-2.5 h-2.5 stroke-[2.5]" />
        </span>
        <span>Back to Top</span>
      </button>

      {/* ===================================================================
          3. SIGNATURE DESIGN MONKS FLOATING BOTTOM GLASS DOCK
      =================================================================== */}
      <div
        ref={moreMenuRef}
        className="fixed inset-x-0 bottom-3 sm:bottom-5 z-50 flex justify-center px-3 pointer-events-none"
      >
        <div
          className={`relative pointer-events-auto ${
            isCaseStudiesPage
              ? 'w-fit max-w-full'
              : 'w-full max-w-[560px] sm:w-fit sm:max-w-full'
          }`}
        >
          {/* UPWARD "MORE" POPOVER MENU (Homepage only) */}
          {!isCaseStudiesPage && moreOpen && (
            <div className="absolute bottom-[calc(100%+12px)] inset-x-0 sm:left-auto sm:right-0 sm:w-[360px] rounded-3xl bg-[#0B0C12]/96 backdrop-blur-2xl border border-white/15 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.65)] animate-scaleIn">
              <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-white/10 px-1">
                <div>
                  <span className="font-sans font-semibold tracking-[-0.005em] text-sm text-white block">
                    Zahidul Islam
                  </span>
                  <span className="text-[11px] text-zinc-400">
                    Performance &amp; Analytics Specialist
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMoreOpen(false)}
                  aria-label="Close menu"
                  className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-1 max-h-[55vh] overflow-y-auto pr-0.5">
                {moreMenuLinks.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.href;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavigate(e, item.href)}
                      className={`group flex items-center justify-between p-2.5 rounded-xl transition-all ${
                        isActive
                          ? 'bg-white/10 text-white'
                          : 'hover:bg-white/[0.06] text-zinc-300 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                            isActive
                              ? 'bg-lime-400/15 border-lime-400/40 text-lime-400'
                              : 'bg-white/5 border-white/10 text-zinc-400 group-hover:text-white'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-sans font-semibold tracking-[-0.005em] text-xs sm:text-[13px] truncate">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-zinc-400 truncate">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-lime-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                    </a>
                  );
                })}
              </div>

              {/* Core Specialization Links inside Popover */}
              <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={(e) => handleNavigate(e, '#services')}
                  className="flex items-center justify-center text-center w-full h-full min-h-[38px] py-2 px-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[10.5px] min-[375px]:text-[11px] font-medium text-zinc-200 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  Google &amp; Meta Ads
                </button>
                <button
                  type="button"
                  onClick={(e) => handleNavigate(e, '#services')}
                  className="flex items-center justify-center text-center w-full h-full min-h-[38px] py-2 px-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[10.5px] min-[375px]:text-[11px] font-medium text-zinc-200 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  GA4 &amp; GTM Tracking
                </button>
              </div>
            </div>
          )}

          {/* MAIN FLOATING DOCK CAPSULE */}
          <nav
            aria-label="Primary floating navigation"
            className={`relative ${
              isCaseStudiesPage
                ? 'grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 min-[375px]:gap-2 sm:gap-3'
                : 'flex items-center justify-between gap-1 min-[375px]:gap-1.5 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-3'
            } px-2 min-[375px]:px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-2xl bg-[#09090D]/92 backdrop-blur-2xl border border-white/12 shadow-[0_20px_50px_rgba(0,0,0,0.55)] overflow-hidden`}
          >
            {/* Design Monks Signature Top Specular Emerald/Lime Rim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-400/75 to-transparent"
            />

            {isCaseStudiesPage ? (
              <>
                <div className="flex items-center justify-center">
                  <a
                    href="/"
                    onClick={(e) => handleNavigate(e, '/')}
                    className="inline-flex items-center justify-center px-2.5 sm:px-3.5 py-2 rounded-xl text-[11px] min-[375px]:text-xs sm:text-[13px] font-sans font-medium tracking-[-0.005em] transition-colors whitespace-nowrap text-zinc-300 hover:text-white hover:bg-white/[0.04]"
                  >
                    Home
                  </a>
                </div>

                <button
                  type="button"
                  onClick={(e) => handleNavigate(e, '#contact')}
                  className="group relative inline-flex items-center justify-center justify-self-center gap-1.5 sm:gap-2 px-3 min-[375px]:px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-[#14161F] hover:bg-[#1C1F2B] text-white text-[11px] min-[375px]:text-xs sm:text-[13px] font-sans font-semibold tracking-[-0.005em] border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_4px_15px_rgba(0,0,0,0.4)] transition-all cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 text-lime-400 hidden sm:inline shrink-0" />
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>

                <div className="flex items-center justify-center">
                  <a
                    href="#portfolio-grid"
                    onClick={(e) => handleNavigate(e, '#portfolio-grid')}
                    className={`inline-flex items-center justify-center px-2.5 sm:px-3.5 py-2 rounded-xl text-[11px] min-[375px]:text-xs sm:text-[13px] font-sans font-medium tracking-[-0.005em] transition-colors whitespace-nowrap ${
                      activeSection === '#portfolio-grid'
                        ? 'text-white bg-white/[0.08]'
                        : 'text-zinc-300 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    Case Studies
                  </a>
                </div>
              </>
            ) : (
              <>
                {/* Left Links: Home, Services */}
                <div className="flex items-center gap-0.5 min-[375px]:gap-1 sm:justify-evenly sm:gap-1.5">
                  {dockLinksLeft.map((link) => {
                    const isActive = activeSection === link.href;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleNavigate(e, link.href)}
                        className={`inline-flex items-center justify-center px-1.5 min-[375px]:px-2.5 sm:px-3.5 py-2 rounded-xl text-[11px] min-[375px]:text-xs sm:text-[13px] font-sans font-medium tracking-[-0.005em] transition-colors whitespace-nowrap ${
                          isActive
                            ? 'text-white bg-white/[0.08]'
                            : 'text-zinc-300 hover:text-white hover:bg-white/[0.04]'
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </div>

                {/* Center Highlighted Pill CTA: "Let's Talk →" */}
                <button
                  type="button"
                  onClick={(e) => handleNavigate(e, '#contact')}
                  className="group relative inline-flex items-center justify-center justify-self-center gap-1.5 sm:gap-2 px-3 min-[375px]:px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-[#14161F] hover:bg-[#1C1F2B] text-white text-[11px] min-[375px]:text-xs sm:text-[13px] font-sans font-semibold tracking-[-0.005em] border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_4px_15px_rgba(0,0,0,0.4)] transition-all cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 text-lime-400 hidden sm:inline shrink-0" />
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>

                {/* Right Links: Case Study, More */}
                <div className="flex items-center gap-0.5 min-[375px]:gap-1 sm:justify-evenly sm:gap-1.5">
                  {dockLinksRight.map((link) => {
                    const isActive = activeSection === link.href;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleNavigate(e, link.href)}
                        className={`inline-flex items-center justify-center px-1.5 min-[375px]:px-2.5 sm:px-3.5 py-2 rounded-xl text-[11px] min-[375px]:text-xs sm:text-[13px] font-sans font-medium tracking-[-0.005em] transition-colors whitespace-nowrap ${
                          isActive
                            ? 'text-white bg-white/[0.08]'
                            : 'text-zinc-300 hover:text-white hover:bg-white/[0.04]'
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}

                  {/* More Popover Trigger */}
                  <button
                    type="button"
                    onClick={() => setMoreOpen((prev) => !prev)}
                    aria-expanded={moreOpen}
                    className={`inline-flex items-center justify-center gap-0.5 sm:gap-1 px-1.5 min-[375px]:px-2.5 sm:px-3.5 py-2 rounded-xl text-[11px] min-[375px]:text-xs sm:text-[13px] font-sans font-medium tracking-[-0.005em] transition-colors cursor-pointer whitespace-nowrap ${
                      moreOpen
                        ? 'text-lime-400 bg-white/[0.08]'
                        : 'text-zinc-300 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <span>More</span>
                    <ChevronUp
                      className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 transition-transform duration-200 ${
                        moreOpen ? 'rotate-180 text-lime-400' : 'text-zinc-400'
                      }`}
                    />
                  </button>
                </div>
              </>
            )}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Navbar;
