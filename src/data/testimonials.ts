/**
 * TEMPORARY NEUTRAL AVATAR PLACEHOLDERS
 * ---------------------------------------------------------------------------
 * These neutral silhouette SVGs are temporary placeholders (never generated
 * or stock human faces). Replace `avatarUrl` with real uploaded client photos
 * in `public/assets/avatars/` and set `isPlaceholderAvatar: false` anytime.
 */
export const TEMPORARY_CLIENT_AVATARS = {
  zinc: '/assets/avatars/placeholder-avatar-zinc.svg',
  slate: '/assets/avatars/placeholder-avatar-slate.svg',
  emerald: '/assets/avatars/placeholder-avatar-emerald.svg',
  stone: '/assets/avatars/placeholder-avatar-stone.svg',
} as const;

export type ReviewPlatform = 'fiverr' | 'upwork' | 'google';

export interface Testimonial {
  id: string;
  /** Temporary generic label until real client names are supplied manually */
  clientName: 'Verified Client';
  /** Verified review platform source (non-linked visual attribution) */
  platform: ReviewPlatform;
  /** Path to client photo (temporary neutral placeholder SVG until real photo is uploaded) */
  avatarUrl: string;
  /** Marks temporary placeholder avatars so assistive tech treats them as decorative */
  isPlaceholderAvatar: boolean;
  /** Verified industry / business context supported by the review or project record */
  industryLabel: string;
  /** Supported service category displayed directly beneath the client name */
  serviceCategory: string;
  /** Balanced verbatim excerpt or complete review text from the supplied Markdown exports */
  quote: string;
  /** Verified numeric rating when available in the source (omitted for unrated endorsements) */
  rating?: number;
}

/**
 * Curated set of 24 distinct genuine client reviews & faithful excerpts from the
 * two supplied Markdown exports, balanced in length (~115–255 chars) so every
 * 1:1 square card displays its complete text without clipping, ellipses, or
 * uneven visual density.
 *
 * Arranged into 3 rows of 8 cards each:
 * - Row 1: Left -> Right
 * - Row 2: Right -> Left
 * - Row 3: Left -> Right
 */
export const TESTIMONIALS: Testimonial[] = [
  // ===========================================================================
  // ROW 1 — LEFT TO RIGHT (8 VERIFIED REVIEWS)
  // ===========================================================================
  {
    id: 'rev-01',
    clientName: 'Verified Client',
    platform: 'fiverr',
    avatarUrl: '/assets/avatars/testimonial-client-01.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Marketing Agency',
    serviceCategory: 'Google Ads, GA4 & GTM',
    quote:
      "This is our 24th project with Zahidul, and he's become a trusted part of our agency's workflow. Having someone who can handle both advertising and technical tracking work has been a real help to our agency.",
    rating: 5.0,
  },
  {
    id: 'rev-02',
    clientName: 'Verified Client',
    platform: 'upwork',
    avatarUrl: '/assets/avatars/testimonial-client-02.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'eCommerce',
    serviceCategory: 'Google Shopping & PMax',
    quote:
      'Zahidul helped us optimize our Performance Max and Google Shopping Ads campaigns, and the difference was noticeable. He fixed several issues, improved the campaign structure, and made sure our conversion tracking was accurate.',
    rating: 5.0,
  },
  {
    id: 'rev-03',
    clientName: 'Verified Client',
    platform: 'fiverr',
    avatarUrl: '/assets/avatars/testimonial-client-03.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Local Business',
    serviceCategory: 'Google Ads & GA4/GTM',
    quote:
      'Zahidul handled the full campaign structure and keyword targeting, and made sure conversion tracking (Google Tag Manager & GA4) was set up correctly from the start. Communication was easy and everything was delivered on time.',
    rating: 5.0,
  },
  {
    id: 'rev-04',
    clientName: 'Verified Client',
    platform: 'google',
    avatarUrl: '/assets/avatars/testimonial-client-04.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Business Account',
    serviceCategory: 'Meta Ads',
    quote:
      'Zahidul was amazing. He helped me sort out my META business account and made it so easy and easy to understand. Thanks so much',
    rating: 5.0,
  },
  {
    id: 'rev-05',
    clientName: 'Verified Client',
    platform: 'fiverr',
    avatarUrl: '/assets/avatars/testimonial-client-05.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'eCommerce',
    serviceCategory: 'GA4 & GTM',
    quote:
      'He did an outstanding job setting up and fixing Google Ads conversion tracking, GA4 eCommerce tracking, and Google Tag Manager (GTM). His technical expertise, professionalism, and attention to detail are impressive.',
    rating: 5.0,
  },
  {
    id: 'rev-06',
    clientName: 'Verified Client',
    platform: 'upwork',
    avatarUrl: '/assets/avatars/testimonial-client-06.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Online Sales',
    serviceCategory: 'Ad Campaigns',
    quote:
      'He did an excellent job running my campaigns optimizing everything and everything converted into sales. I will continue working with him. He did an amazing job.',
    rating: 5.0,
  },
  {
    id: 'rev-07',
    clientName: 'Verified Client',
    platform: 'fiverr',
    avatarUrl: '/assets/avatars/testimonial-client-07.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Home & Local Services',
    serviceCategory: 'Google Ads',
    quote:
      "We hired Zahidul to improve our Google Ads campaigns for our local service business, and the results have been very positive. We're now seeing better-quality enquiries and have a much stronger campaign structure to build on.",
    rating: 5.0,
  },
  {
    id: 'rev-08',
    clientName: 'Verified Client',
    platform: 'google',
    avatarUrl: '/assets/avatars/testimonial-client-08.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Brand Growth',
    serviceCategory: 'Search Engine Marketing',
    quote:
      'As always Zahidul exceeded expecations. He set my campaign up immediately and i am already getting new followers. I can´t recommend him enough.',
    rating: 5.0,
  },

  // ===========================================================================
  // ROW 2 — RIGHT TO LEFT (8 VERIFIED REVIEWS)
  // ===========================================================================
  {
    id: 'rev-09',
    clientName: 'Verified Client',
    platform: 'upwork',
    avatarUrl: '/assets/avatars/testimonial-client-09.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Appointment Booking',
    serviceCategory: 'Meta Ads, Pixel & CAPI',
    quote:
      'He thoroughly audited our Meta Ads account, configured Meta Pixel, Conversion API, and Google Tag Manager (GTM) correctly, and implemented accurate conversion tracking for both phone call bookings and online appointments.',
    rating: 5.0,
  },
  {
    id: 'rev-10',
    clientName: 'Verified Client',
    platform: 'fiverr',
    avatarUrl: '/assets/avatars/testimonial-client-10.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Automotive',
    serviceCategory: 'Google Ads',
    quote:
      'Zahidul did an excellent job managing and optimizing our Google Ads campaigns. He took the time to understand our automotive business and our goals, and was proactive with campaign optimization, keyword research, and targeting.',
    rating: 5.0,
  },
  {
    id: 'rev-11',
    clientName: 'Verified Client',
    platform: 'fiverr',
    avatarUrl: '/assets/avatars/testimonial-client-11.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Online Business',
    serviceCategory: 'Ad Campaigns',
    quote:
      'This is my 2nd time working with zahidul and there will be many more times I need his service. Again he has gone above and beyond and completely transformed my ad campaigns making them better and far more effective. Thank you again zahidul.',
    rating: 5.0,
  },
  {
    id: 'rev-12',
    clientName: 'Verified Client',
    platform: 'upwork',
    avatarUrl: '/assets/avatars/testimonial-client-12.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Online Business',
    serviceCategory: 'GA4 & GTM',
    quote:
      "We needed someone to fix our tracking setup, and Zahidul did an excellent job. He configured GA4, Google Tag Manager, and Google Ads conversion tracking, then carefully tested everything to make sure the data was accurate.",
    rating: 5.0,
  },
  {
    id: 'rev-13',
    clientName: 'Verified Client',
    platform: 'fiverr',
    avatarUrl: '/assets/avatars/testimonial-client-13.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Online Business',
    serviceCategory: 'Meta Ads',
    quote:
      'He did the best decision regarding the meta ads and optimization. I recommend him for better results and conversions',
    rating: 5.0,
  },
  {
    id: 'rev-14',
    clientName: 'Verified Client',
    platform: 'google',
    avatarUrl: '/assets/avatars/testimonial-client-14.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Online Business',
    serviceCategory: 'Google Ads Audit',
    quote:
      'Zahidul completed a thorough Google Ads audit and quickly found several areas where our account could be improved. He optimized the campaign structure, refined our keywords and bidding strategy, and fixed conversion tracking issues.',
    rating: 5.0,
  },
  {
    id: 'rev-15',
    clientName: 'Verified Client',
    platform: 'fiverr',
    avatarUrl: '/assets/avatars/testimonial-client-15.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Online Business',
    serviceCategory: 'Facebook Ads',
    quote:
      'Real professional… Great communication it’s a work in progress because we’re trying to get the biggest banging for my buck through Facebook ad manager, but he’s doing a good job',
    rating: 4.7,
  },
  {
    id: 'rev-16',
    clientName: 'Verified Client',
    platform: 'upwork',
    avatarUrl: '/assets/avatars/testimonial-client-16.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'eCommerce',
    serviceCategory: 'Shopify',
    quote:
      'Zahidul created a fantastic Shopify website, demonstrating his deep expertise in the platform. His attention to detail and ability to deliver high-quality results were outstanding. Highly recommended!',
  },

  // ===========================================================================
  // ROW 3 — LEFT TO RIGHT (8 VERIFIED REVIEWS)
  // ===========================================================================
  {
    id: 'rev-17',
    clientName: 'Verified Client',
    platform: 'fiverr',
    avatarUrl: '/assets/avatars/testimonial-client-17.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Online Business',
    serviceCategory: 'Conversion Tracking',
    quote:
      'This is our 16th project together, and I’m very satisfied with his professionalism, communication, and technical expertise. He provides reliable Google Ads conversion tracking, Meta Ads tracking, GA4, and GTM setup.',
    rating: 5.0,
  },
  {
    id: 'rev-18',
    clientName: 'Verified Client',
    platform: 'google',
    avatarUrl: '/assets/avatars/testimonial-client-18.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Studio Hire',
    serviceCategory: 'Google Shopping & Meta Ads',
    quote:
      'Excellent experience working with Zahidul on our Google Shopping Ads and Meta Ads campaigns for our studio hire business. He understood our goal of generating bookings and built campaigns focused on the right audience.',
    rating: 5.0,
  },
  {
    id: 'rev-19',
    clientName: 'Verified Client',
    platform: 'fiverr',
    avatarUrl: '/assets/avatars/testimonial-client-19.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Local Services',
    serviceCategory: 'Google Ads',
    quote:
      'Zahidul has been an outstanding partner in managing our Google Ads campaigns for our local service business. His ongoing optimization has helped us generate more qualified local leads while improving campaign efficiency.',
    rating: 5.0,
  },
  {
    id: 'rev-20',
    clientName: 'Verified Client',
    platform: 'upwork',
    avatarUrl: '/assets/avatars/testimonial-client-20.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Online Business',
    serviceCategory: 'Conversion Tracking',
    quote:
      'Zahidul did an excellent job with my Google Ads conversion tracking. He carefully reviewed my existing setup, checked the tracking configuration, made the necessary adjustments, and tested everything to make sure it was working.',
    rating: 5.0,
  },
  {
    id: 'rev-21',
    clientName: 'Verified Client',
    platform: 'fiverr',
    avatarUrl: '/assets/avatars/testimonial-client-21.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Online Business',
    serviceCategory: 'Google Ads & GTM',
    quote:
      'This is our second project with Zahidul, and once again he did a great job. He helped us improve our Google Ads Search campaign and made sure the conversion tracking was working correctly. Everything was delivered on time.',
    rating: 5.0,
  },
  {
    id: 'rev-22',
    clientName: 'Verified Client',
    platform: 'google',
    avatarUrl: '/assets/avatars/testimonial-client-22.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Brand & Website',
    serviceCategory: 'Paid Ad Campaign',
    quote:
      'Zahidul does an amazing job and is very responsive. He answered all of my questions and he was always willing to hop on a zoom call when needed. This was my first ad campaign and he brought more engagement to my social and website.',
    rating: 5.0,
  },
  {
    id: 'rev-23',
    clientName: 'Verified Client',
    platform: 'fiverr',
    avatarUrl: '/assets/avatars/testimonial-client-23.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Direct Client',
    serviceCategory: 'Campaign Collaboration',
    quote:
      'This may have been the most seemless collaboration. zahidul quickly answered all my questions once we got started he hit the ground running. He is extremely attentive & trustworthy. Im excited to do more with with him in the near future!',
    rating: 5.0,
  },
  {
    id: 'rev-24',
    clientName: 'Verified Client',
    platform: 'upwork',
    avatarUrl: '/assets/avatars/testimonial-client-24.webp',
    isPlaceholderAvatar: false,
    industryLabel: 'Direct Client',
    serviceCategory: 'Campaign Management',
    quote:
      'Excellent experience from start to finish. He was extremely professional, attentive, organized, and easy to communicate with throughout the entire process. I really appreciate his responsiveness and attention to detail.',
    rating: 5.0,
  },
];

/**
 * Three balanced horizontal rows of 8 cards each:
 * - Row 1: Left -> Right
 * - Row 2: Right -> Left
 * - Row 3: Left -> Right
 */
export const TESTIMONIAL_ROWS: readonly [
  Testimonial[],
  Testimonial[],
] = [
  TESTIMONIALS.slice(0, 12),
  TESTIMONIALS.slice(12, 24),
];
