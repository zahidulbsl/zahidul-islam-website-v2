import React from 'react';
import {
  ArrowUp,
  ArrowRight,
} from 'lucide-react';
import { scrollToSection } from '../utils/scroll';
import { CASE_STUDIES_PATH } from '../utils/routing';
import { trackCtaClick } from '../utils/tracking';
import { OFFICIAL_CREDENTIALS } from '../data/credentials';
import { BRAND_LOGO_CONFIG, BrandLogo } from './BrandLogo';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenContact: () => void;
  onNavigate?: (href: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenBooking,
  onNavigate,
}) => {
  const scrollToTop = () => {
    scrollToSection('#home');
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (
      href.startsWith('/') &&
      (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
    ) {
      return;
    }
    e.preventDefault();
    if (onNavigate) {
      onNavigate(href);
    } else {
      scrollToSection(href);
    }
  };

  const quickNav = [
    { label: 'About Zahidul', href: '/#about' },
    { label: 'Campaign Results', href: CASE_STUDIES_PATH },
    { label: 'Services', href: '/#services' },
    { label: 'Work Process', href: '/#process' },
    { label: 'Client Reviews', href: '#reviews' },
    { label: 'FAQs', href: '/#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  const coreServices = [
    'Google Ads Management',
    'Meta Ads Management',
    'Google Shopping & eCommerce Ads',
    'Lead Generation Advertising',
    'GA4, GTM & Conversion Tracking',
    'Google Ads Audit & Optimization',
  ];

  return (
    <footer className="relative overflow-hidden bg-[#05060A] border-t border-white/[0.08] pt-12 sm:pt-16 lg:pt-20 pb-24 sm:pb-28 text-zinc-400">
      {/* Subtle Top Specular Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 1. MAIN FOOTER CONTENT — TWO-COLUMN MOBILE DIRECTORY, THREE-COLUMN DESKTOP GRID */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-y-9 gap-x-4 sm:gap-x-6 md:gap-y-10 md:gap-x-8 lg:gap-x-12 pb-10 sm:pb-12">
          {/* COLUMN 1: ZAHIDUL ISLAM INTRODUCTION & DESCRIPTION (6 COLS) */}
          <div className="col-span-2 md:col-span-12 lg:col-span-6 space-y-4">
            <button
              type="button"
              onClick={() => (onNavigate ? onNavigate('/') : scrollToTop())}
              aria-label={`${BRAND_LOGO_CONFIG.brandText} - Home`}
              className="flex items-center text-left group cursor-pointer transition-opacity hover:opacity-90"
            >
              <BrandLogo className="h-9 sm:h-10 w-auto" />
            </button>

            <p className="text-xs font-mono uppercase tracking-wider text-lime-400">
              Google Ads, Meta Ads &amp; Conversion Tracking Specialist
            </p>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-md">
              Direct, transparent Google Ads, Meta Ads, and GA4/GTM conversion
              tracking management helping service businesses and eCommerce
              brands turn ad spend into qualified inquiries and sales.
            </p>

            {/* 5. PROFILE CREDENTIALS — Highlighted Non-Clickable Badge */}
            <div className="pt-1">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-lime-400/35 text-xs font-mono font-semibold text-zinc-200 select-none">
                <span className="w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0" />
                <span>{OFFICIAL_CREDENTIALS.freelancerStatus}</span>
              </div>
            </div>
          </div>

          {/* COLUMN 2: NAVIGATION LINKS (LEFT ON MOBILE, 3 COLS ON DESKTOP) */}
          <div className="col-span-1 md:col-span-5 lg:col-span-3 h-full flex flex-col space-y-3 sm:space-y-4 min-w-0">
            <h3 className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em] sm:tracking-[0.16em] text-white font-bold">
              Navigation
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 text-[12.5px] min-[375px]:text-[13px] sm:text-sm leading-snug sm:leading-normal">
              {quickNav.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-zinc-400 hover:text-white transition-colors inline-flex items-center gap-1.5 break-words"
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: SERVICES LINKS (RIGHT ON MOBILE, 3 COLS ON DESKTOP) */}
          <div className="col-span-1 md:col-span-7 lg:col-span-3 h-full flex flex-col space-y-3 sm:space-y-4 min-w-0">
            <h3 className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em] sm:tracking-[0.16em] text-white font-bold">
              Services
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 text-[12.5px] min-[375px]:text-[13px] sm:text-sm leading-snug sm:leading-normal">
              {coreServices.map((service) => (
                <li key={service} className="text-zinc-400">
                  <a
                    href="/#services"
                    onClick={(e) => handleNavClick(e, '/#services')}
                    className="hover:text-white transition-colors inline-block break-words"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 2. FIRST HORIZONTAL DIVIDER */}
        <div className="border-t border-white/[0.08]" />

        {/* 3. FOOTER BOTTOM INFORMATION ROW */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="font-mono text-zinc-500 text-center sm:text-left">
            Copyright © 2026 Zahidul Islam. All Rights Reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => {
                trackCtaClick({
                  ctaText: 'Book Free Strategy Call',
                  ctaLocation: 'footer',
                });
                onOpenBooking();
              }}
              className="inline-flex items-center gap-1.5 font-mono text-zinc-300 hover:text-lime-400 transition-colors cursor-pointer"
            >
              <span>Book Free Strategy Call</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 font-mono font-semibold text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 4. LARGE PERSONAL BRAND LOGO — ABSOLUTE BOTTOM */}
        <div className="pt-6 sm:pt-8 pb-2 select-none overflow-hidden text-center">
          <div
            aria-hidden="true"
            className="font-display font-black text-[11.2vw] sm:text-[10.8vw] lg:text-[8.75rem] whitespace-nowrap leading-[0.9] tracking-[-0.04em] bg-gradient-to-b from-white via-zinc-300 to-zinc-800/40 bg-clip-text text-transparent"
          >
            Zahidul Islam
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
