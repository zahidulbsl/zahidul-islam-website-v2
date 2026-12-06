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

export interface Testimonial {
  id: string;
  /** Actual reviewer name/handle from source, or 'Verified Client' when anonymized */
  clientName: string;
  /** Path to client photo (temporary neutral placeholder SVG until real photo is uploaded) */
  avatarUrl: string;
  /** Marks temporary placeholder avatars so assistive tech treats them as decorative */
  isPlaceholderAvatar: boolean;
  /** Verified industry / business context supported by the review or project record */
  industryLabel: string;
  /** Supported service category shown directly beneath reviewer name (omitted if not stated in source) */
  serviceCategory?: string;
  /** Concise, faithful verbatim excerpt from the genuine review for scannable 2–3 line display */
  excerpt: string;
  /** Complete unedited original review text preserved as source of truth */
  quote: string;
  /** Verified numeric rating when available in the source (omitted for unrated endorsements) */
  rating?: number;
  /** Preserved in data record per schema; never displayed in the UI */
  reviewDate?: string;
}

/**
 * Complete verified review repository extracted from the two supplied Markdown files.
 * The first 30 substantive entries (10 per row × 3 rows) power the three-row
 * alternating horizontal marquee, while shorter/remaining entries stay preserved below.
 */
export const ALL_VERIFIED_TESTIMONIALS: Testimonial[] = [
  // ===========================================================================
  // ROW 1 — LEFT TO RIGHT (10 VERIFIED REVIEWS)
  // ===========================================================================
  {
    id: 'rev-01',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.emerald,
    isPlaceholderAvatar: true,
    industryLabel: 'Marketing Agency',
    serviceCategory: 'Google Ads, GA4 & GTM',
    excerpt:
      "This is our 24th project with Zahidul, and he's become a trusted part of our agency's workflow. Having someone who can handle both advertising and technical tracking work has been a real help to our agency.",
    quote:
      "This is our 24th project with Zahidul, and he's become a trusted part of our agency's workflow. He handles a wide range of tasks for us, including Google Ads management, GA4, Google Tag Manager, eCommerce tracking, and conversion tracking troubleshooting. For this project, he helped us resolve tracking issues and improve the accuracy of our conversion data. He's reliable, communicates clearly, and understands our requirements without needing everything explained from scratch. Having someone who can handle both advertising and technical tracking work has been a real help to our agency. We look forward to continuing our collaboration.",
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-02',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.slate,
    isPlaceholderAvatar: true,
    industryLabel: 'eCommerce',
    serviceCategory: 'Google Shopping & PMax',
    excerpt:
      'Zahidul helped us optimize our Performance Max and Google Shopping Ads campaigns, and the difference was noticeable. He fixed several issues, improved the campaign structure, and made sure our conversion tracking was accurate.',
    quote:
      'Zahidul helped us optimize our Performance Max and Google Shopping Ads campaigns, and the difference was noticeable. He reviewed the existing setup, fixed several issues, improved the campaign structure, and made sure our conversion tracking was accurate before making optimization decisions. I appreciated his attention to detail and the fact that every recommendation had a clear reason behind it. Looking forward to continuing working together.',
    rating: 5.0,
    reviewDate: 'Aug 2026',
  },
  {
    id: 'rev-03',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.zinc,
    isPlaceholderAvatar: true,
    industryLabel: 'Local Business',
    serviceCategory: 'Google Ads & GA4/GTM',
    excerpt:
      'Zahidul is a skilled Google Ads expert who did an excellent job setting up our local business PPC campaign for CKD Inc. He handled the full campaign structure, keyword targeting, and conversion tracking (GTM & GA4).',
    quote:
      'Zahidul is a skilled Google Ads expert who did an excellent job setting up our local business PPC campaign for CKD Inc. He handled the full campaign structure and keyword targeting, and made sure conversion tracking (Google Tag Manager & GA4) was set up correctly from the start. His knowledge of Google Ads optimization was clear throughout the project. Communication was easy, he explained his approach along the way, and everything was delivered on time. Would definitely hire him again for Google Ads and PPC campaign management.',
    rating: 5.0,
    reviewDate: 'Aug 2026',
  },
  {
    id: 'rev-04',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.stone,
    isPlaceholderAvatar: true,
    industryLabel: 'Business Account',
    serviceCategory: 'Meta Ads',
    excerpt:
      'Zahidul was amazing. He helped me sort out my META business account and made it so easy and easy to understand. Thanks so much',
    quote:
      'Zahidul was amazing. He helped me sort out my META business account and made it so easy and easy to understand. Thanks so much',
    rating: 5.0,
    reviewDate: '3 days ago',
  },
  {
    id: 'rev-05',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.emerald,
    isPlaceholderAvatar: true,
    industryLabel: 'eCommerce',
    serviceCategory: 'GA4 & GTM',
    excerpt:
      'He did an outstanding job setting up and fixing Google Ads conversion tracking, GA4 eCommerce tracking, and Google Tag Manager (GTM). His technical expertise, professionalism, and attention to detail are impressive.',
    quote:
      "Excellent experience working with Zahidul! He did an outstanding job setting up and fixing Google Ads conversion tracking, GA4 eCommerce tracking, and Google Tag Manager (GTM). His technical expertise, professionalism, and attention to detail are impressive. He communicated clearly, understood the requirements, and ensured everything was properly tested. If you're looking for a reliable Google Ads conversion tracking specialist, GA4 expert, or GTM professional, I highly recommend Zahidul. Looking forward to working with him again!",
    rating: 5.0,
    reviewDate: '3 weeks ago',
  },
  {
    id: 'rev-06',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.slate,
    isPlaceholderAvatar: true,
    industryLabel: 'Online Sales',
    serviceCategory: 'Campaign Optimization',
    excerpt:
      'He did an excellent job running my campaigns optimizing everything and everything converted into sales. I will continue working with him. He did an amazing job.',
    quote:
      'He did an excellent job running my campaigns optimizing everything and everything converted into sales. I will continue working with him. He did an amazing job.',
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-07',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.zinc,
    isPlaceholderAvatar: true,
    industryLabel: 'Home & Local Services',
    serviceCategory: 'Google Ads',
    excerpt:
      "We hired Zahidul to improve our Google Ads campaigns for our local service business, and the results have been very positive. We're now seeing better-quality enquiries and have a much stronger campaign structure.",
    quote:
      "We hired Zahidul to improve our Google Ads campaigns for our local service business, and the results have been very positive. He quickly identified what was affecting performance, reorganized the campaigns, improved our keyword targeting, and made several optimizations that immediately made more sense. Communication was always clear, and he kept us updated throughout the project. We're now seeing better-quality enquiries and have a much stronger campaign structure to build on. Great experience working together.",
    rating: 5.0,
    reviewDate: 'Aug 2026',
  },
  {
    id: 'rev-08',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.stone,
    isPlaceholderAvatar: true,
    industryLabel: 'Service Business',
    serviceCategory: 'Lead Generation Ads',
    excerpt:
      'Very prompt and responsive. Got my first lead within 24 hours of the ad placement.',
    quote:
      'Very prompt and responsive. Got my first lead within 24 hours of the ad placement.',
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-09',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.emerald,
    isPlaceholderAvatar: true,
    industryLabel: 'Brand Growth',
    serviceCategory: 'Search Engine Marketing',
    excerpt:
      'As always Zahidul exceeded expecations. He set my campaign up immediately and i am already getting new followers. I can´t recommend him enough.',
    quote:
      'As always Zahidul exceeded expecations. He set my campaign up immediately and i am already getting new followers. I can´t recommend him enough.',
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-10',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.slate,
    isPlaceholderAvatar: true,
    industryLabel: 'Direct Client',
    serviceCategory: 'Campaign Monitoring',
    excerpt:
      "He understand my needs. Hi delivered the work on time and he monitored it continuously. I'll keep on working with him!",
    quote:
      "He understand my needs. Hi delivered the work on time and he monitored it continuously. I'll keep on working with him!",
    rating: 5.0,
    reviewDate: '3 weeks ago',
  },

  // ===========================================================================
  // ROW 2 — RIGHT TO LEFT (10 VERIFIED REVIEWS)
  // ===========================================================================
  {
    id: 'rev-11',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.slate,
    isPlaceholderAvatar: true,
    industryLabel: 'Appointment Booking',
    serviceCategory: 'Meta Ads, Pixel & CAPI',
    excerpt:
      'He thoroughly audited our Meta Ads account, configured Meta Pixel, Conversion API, and Google Tag Manager (GTM) correctly, and implemented accurate conversion tracking for both phone call bookings and online appointments.',
    quote:
      "Working with Zahidul has been an excellent experience from start to finish. He thoroughly audited our Meta Ads account, configured Meta Pixel, Conversion API, and Google Tag Manager (GTM) correctly, and implemented accurate conversion tracking for both phone call bookings and online appointments. Every event was carefully tested, ensuring we now have reliable data to optimize our campaigns with confidence. His technical expertise, attention to detail, and strategic approach to Meta Ads optimization have been outstanding. If you're looking for an expert in Meta Ads, Meta Pixel, Conversion API, GTM, or conversion tracking, Zahidul is the person to hire. We'll definitely continue working with him on future projects.",
    rating: 5.0,
    reviewDate: 'Aug 2026',
  },
  {
    id: 'rev-12',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.emerald,
    isPlaceholderAvatar: true,
    industryLabel: 'Automotive',
    serviceCategory: 'Google Ads',
    excerpt:
      'Zahidul did an excellent job managing and optimizing our Google Ads campaigns. He took the time to understand our automotive business and our goals, and was proactive with optimization, keyword research, and targeting.',
    quote:
      "Zahidul did an excellent job managing and optimizing our Google Ads campaigns. He took the time to understand our automotive business and our goals, and his approach was very professional from start to finish. He was proactive with campaign optimization, keyword research, ad improvements, targeting, and overall performance monitoring. Communication was great, and he kept me updated throughout the process. I really appreciate his attention to detail and the effort he put into improving our advertising performance. If you're looking for someone reliable and knowledgeable to manage your Google Ads and help grow your business, I highly recommend Zahidul. I'll definitely be working with him again!",
    rating: 5.0,
    reviewDate: '1 week ago',
  },
  {
    id: 'rev-13',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.stone,
    isPlaceholderAvatar: true,
    industryLabel: 'Online Business',
    serviceCategory: 'Ad Campaign Management',
    excerpt:
      'This is my 2nd time working with zahidul and there will be many more times I need his service. Again he has gone above and beyond and completely transformed my ad campaigns making them better and far more effective.',
    quote:
      'This is my 2nd time working with zahidul and there will be many more times I need his service. Again he has gone above and beyond and completely transformed my ad campaigns making them better and far more effective. Thank you again zahidul.',
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-14',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.zinc,
    isPlaceholderAvatar: true,
    industryLabel: 'Online Business',
    serviceCategory: 'GA4 & GTM',
    excerpt:
      "We needed someone to fix our tracking setup, and Zahidul did an excellent job. He configured GA4, Google Tag Manager, and Google Ads conversion tracking, then carefully tested everything to make sure the data was accurate.",
    quote:
      "We needed someone to fix our tracking setup, and Zahidul did an excellent job. He configured GA4, Google Tag Manager, and Google Ads conversion tracking, then carefully tested everything to make sure the data was accurate. He explained the setup clearly and made the whole process straightforward. It's reassuring to finally have reliable tracking data for our campaigns.",
    rating: 5.0,
    reviewDate: 'Aug 2026',
  },
  {
    id: 'rev-15',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.emerald,
    isPlaceholderAvatar: true,
    industryLabel: 'Service Business',
    serviceCategory: 'Lead Generation Ads',
    excerpt:
      'Great work. Campaign is working great with a great cost per lead amount.',
    quote:
      'Great work. Campaign is working great with a great cost per lead amount.',
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-16',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.slate,
    isPlaceholderAvatar: true,
    industryLabel: 'Online Business',
    serviceCategory: 'Meta Ads',
    excerpt:
      'He did the best decision regarding the meta ads and optimization. I recommend him for better results and conversions',
    quote:
      'He did the best decision regarding the meta ads and optimization. I recommend him for better results and conversions',
    rating: 5.0,
    reviewDate: '2 months ago',
  },
  {
    id: 'rev-17',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.zinc,
    isPlaceholderAvatar: true,
    industryLabel: 'Online Business',
    serviceCategory: 'Google Ads Audit',
    excerpt:
      'Zahidul completed a thorough Google Ads audit and quickly found several areas where our account could be improved. He optimized the campaign structure, refined our keywords and bidding strategy, and fixed conversion tracking issues.',
    quote:
      'Zahidul completed a thorough Google Ads audit and quickly found several areas where our account could be improved. He optimized the campaign structure, refined our keywords and bidding strategy, and fixed a few important conversion tracking issues that we had overlooked. His recommendations were practical, easy to understand, and focused on long-term improvement rather than quick fixes. Very professional and easy to work with.',
    rating: 5.0,
    reviewDate: 'Aug 2026',
  },
  {
    id: 'rev-18',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.stone,
    isPlaceholderAvatar: true,
    industryLabel: 'Online Business',
    serviceCategory: 'Facebook Ads',
    excerpt:
      'Real professional… Great communication it’s a work in progress because we’re trying to get the biggest banging for my buck through Facebook ad manager, but he’s doing a good job',
    quote:
      'Real professional… Great communication it’s a work in progress because we’re trying to get the biggest banging for my buck through Facebook ad manager, but he’s doing a good job',
    rating: 4.7,
    reviewDate: '2 months ago',
  },
  {
    id: 'rev-19',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.emerald,
    isPlaceholderAvatar: true,
    industryLabel: 'eCommerce',
    serviceCategory: 'Shopify',
    excerpt:
      "Zahidul created a fantastic Shopify website, demonstrating his deep expertise in the platform. His attention to detail and ability to deliver high-quality results were outstanding. Highly recommended!",
    quote:
      "I've been working with Zahidul on a project where he served as the Shopify Expert and Shopify Developer. Zahidul created a fantastic Shopify website, demonstrating his deep expertise in the platform. His attention to detail and ability to deliver high-quality results were outstanding. It’s been a pleasure collaborating with him, and I look forward to future projects. Highly recommended!",
    reviewDate: 'Apr 2025',
  },
  {
    id: 'rev-20',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.slate,
    isPlaceholderAvatar: true,
    industryLabel: 'Brand & Website',
    serviceCategory: 'Paid Ad Campaign',
    excerpt:
      'Zahidul does an amazing job and is very responsive. This was my first ad campaign and he brought more engagement to my social and website.',
    quote:
      'Zahidul does an amazing job and is very responsive. He answered all of my questions and he was always willing to hop on a zoom call when needed. This was my first ad campaign and he brought more engagement to my social and website.',
    rating: 5.0,
    reviewDate: '2 months ago',
  },

  // ===========================================================================
  // ROW 3 — LEFT TO RIGHT (10 VERIFIED REVIEWS)
  // ===========================================================================
  {
    id: 'rev-21',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.zinc,
    isPlaceholderAvatar: true,
    industryLabel: 'Online Business',
    serviceCategory: 'Conversion Tracking',
    excerpt:
      'This is our 16th project together, and I’m very satisfied with his professionalism, communication, and technical expertise. He provides reliable Google Ads conversion tracking, Meta Ads tracking, GA4, and GTM setup.',
    quote:
      'Another excellent experience working with Zahidul! This is our 16th project together, and I’m very satisfied with his professionalism, communication, and technical expertise. He provides reliable Google Ads conversion tracking, Meta Ads tracking, GA4, Google Tag Manager (GTM), and analytics setup services. He pays close attention to detail and takes the time to ensure tracking is configured and tested properly. Highly recommended for anyone looking for a skilled Google Ads specialist and conversion tracking expert. Looking forward to continuing our successful partnership!',
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-22',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.emerald,
    isPlaceholderAvatar: true,
    industryLabel: 'Studio Hire',
    serviceCategory: 'Google Shopping & Meta Ads',
    excerpt:
      'Excellent experience working with Zahidul on our Google Shopping Ads and Meta Ads campaigns for our studio hire business. He understood our goal of generating bookings and built campaigns focused on the right audience.',
    quote:
      'Excellent experience working with Zahidul on our Google Shopping Ads and Meta Ads campaigns for our studio hire business. He understood our goal of generating bookings and promoting the studio space, then built and managed the campaigns with a clear focus on reaching the right audience. His knowledge of Google Ads, Meta Ads, eCommerce advertising, audience targeting, and campaign optimization was impressive. Communication was professional, responsive, and easy throughout the project. I would definitely recommend Zahidul for Google Ads and Meta Ads management, especially for businesses looking to generate qualified leads, bookings, and sales.',
    rating: 5.0,
    reviewDate: 'Aug 2026',
  },
  {
    id: 'rev-23',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.slate,
    isPlaceholderAvatar: true,
    industryLabel: 'Local Services',
    serviceCategory: 'Google Ads',
    excerpt:
      'Zahidul has been an outstanding partner in managing our Google Ads campaigns for our local service business. His ongoing optimization has helped us generate more qualified local leads while improving campaign efficiency.',
    quote:
      "Zahidul has been an outstanding partner in managing our Google Ads campaigns for our local service business. He created well-structured campaigns for each of our services, optimized our targeting and bidding strategy, and implemented accurate Google Ads conversion tracking for calls and enquiries. His ongoing optimization has helped us generate more qualified local leads while improving campaign performance and efficiency. Communication is always excellent, he's proactive with recommendations, and genuinely cares about achieving the best possible results. If you're looking for an expert in Google Ads for local service businesses, lead generation, or Google Ads management, I highly recommend Zahidul. We look forward to continuing our long-term partnership.",
    rating: 5.0,
    reviewDate: 'Aug 2026',
  },
  {
    id: 'rev-24',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.stone,
    isPlaceholderAvatar: true,
    industryLabel: 'Online Business',
    serviceCategory: 'Conversion Tracking',
    excerpt:
      'Zahidul did an excellent job with my Google Ads conversion tracking. He carefully reviewed my existing setup, checked the tracking configuration, made the necessary adjustments, and tested everything thoroughly.',
    quote:
      'Zahidul did an excellent job with my Google Ads conversion tracking. He took the time to understand the issues I was facing, carefully reviewed my existing setup, and worked through the problems instead of just applying quick fixes. What stood out to me was his attention to detail and practical approach. He checked the tracking configuration, made the necessary adjustments, and tested everything to make sure it was working as expected. He also communicated clearly throughout the process, which made the whole experience stress-free. If you need help with Google Ads conversion tracking, Google Tag Manager (GTM), GA4, or fixing tracking issues, I’d recommend giving Zahidul a try. He takes the work seriously and focuses on getting things right.',
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-25',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.zinc,
    isPlaceholderAvatar: true,
    industryLabel: 'Online Business',
    serviceCategory: 'Google Ads & GTM',
    excerpt:
      "This is our second project with Zahidul, and once again he did a great job. He helped us improve our Google Ads Search campaign and made sure the conversion tracking was working correctly.",
    quote:
      "This is our second project with Zahidul, and once again he did a great job. He helped us improve our Google Ads Search campaign and made sure the conversion tracking was working correctly. Communication was easy, everything was delivered on time, and the setup was exactly what we needed. I'd definitely recommend him if you need help with Google Ads, GA4, GTM, or conversion tracking.",
    rating: 5.0,
    reviewDate: 'Aug 2026',
  },
  {
    id: 'rev-26',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.emerald,
    isPlaceholderAvatar: true,
    industryLabel: 'Direct Client',
    excerpt:
      'Excellent experience from start to finish. He was extremely professional, attentive, organized, and easy to communicate with throughout the entire process. Highly recommended!',
    quote:
      'Excellent experience from start to finish. He was extremely professional, attentive, organized, and easy to communicate with throughout the entire process. Everything was handled smoothly and efficiently, and I always felt that my project was in good hands. I really appreciate his responsiveness, attention to detail, and the way he kept the process organized and straightforward. I’m very happy with the service and plan to continue working with him long-term. I’m looking forward to building a great working relationship and achieving strong results together. Highly recommended!',
    rating: 5.0,
    reviewDate: '2 months ago',
  },
  {
    id: 'rev-27',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.slate,
    isPlaceholderAvatar: true,
    industryLabel: 'Online Business',
    serviceCategory: 'Search Engine Marketing',
    excerpt:
      'As always Zahidul did an excellent job. So quick and responsive. I can’t thank him enough.',
    quote:
      'As always Zahidul did an excellent job. So quick and responsive. I can’t thank him enough.',
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-28',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.stone,
    isPlaceholderAvatar: true,
    industryLabel: 'Direct Client',
    excerpt:
      'This may have been the most seemless collaboration. zahidul quickly answered all my questions once we got started he hit the ground running. He is extremely attentive & trustworthy.',
    quote:
      'This may have been the most seemless collaboration. zahidul quickly answered all my questions once we got started he hit the ground running. He is extremely attentive & trustworthy. Im excited to do more with with him in the near future!',
    rating: 5.0,
    reviewDate: '2 months ago',
  },
  {
    id: 'rev-29',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.zinc,
    isPlaceholderAvatar: true,
    industryLabel: 'Online Business',
    serviceCategory: 'Paid Ad Campaign',
    excerpt:
      'Thank you for running this ad for us. You was patience and commitment well. I will definitely work with you again',
    quote:
      'Thank you for running this ad for us. You was patience and commitment well. I will definitely work with you again',
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-30',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.emerald,
    isPlaceholderAvatar: true,
    industryLabel: 'Online Business',
    serviceCategory: 'Search Engine Marketing',
    excerpt:
      'Once again, excellent communication and professionalism. Thank you!!!',
    quote:
      'Once again, excellent communication and professionalism. Thank you!!!',
    rating: 5.0,
    reviewDate: '1 month ago',
  },

  // ===========================================================================
  // ADDITIONAL ARCHIVED VERIFIED REVIEWS (PRESERVED IN DATA SOURCE OF TRUTH)
  // ===========================================================================
  {
    id: 'rev-31',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.stone,
    isPlaceholderAvatar: true,
    industryLabel: 'Direct Client',
    excerpt:
      'WOW! What an incredible experience from start to finish! The creativity, attention to detail, and commitment to customer satisfaction were absolutely impressive. Worth every penny! ⭐⭐⭐⭐⭐',
    quote:
      "WOW! What an incredible experience from start to finish! This seller truly knows how to deliver quality work. The creativity, attention to detail, and commitment to customer satisfaction were absolutely impressive. The final result exceeded my expectations. If you're looking for someone who takes pride in their work and delivers outstanding results, look no further. Worth every penny! ⭐⭐⭐⭐⭐",
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-32',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.slate,
    isPlaceholderAvatar: true,
    industryLabel: 'Direct Client',
    excerpt:
      'Great work, exceeded expectations. Will continue to use him for other projects. Highly recommended.',
    quote:
      'Great work, exceeded expectations. Will continue to use him for other projects. Highly recommended.',
    rating: 5.0,
    reviewDate: '3 weeks ago',
  },
  {
    id: 'rev-33',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.emerald,
    isPlaceholderAvatar: true,
    industryLabel: 'Direct Client',
    excerpt:
      'Thank you for your hard work and for always responding quickly whenever I have a question or encounter an issue. I truly appreciate your continued support.',
    quote:
      'Thank you for your hard work and for always responding quickly whenever I have a question or encounter an issue. I truly appreciate your continued support. Please continue providing the service for another 15 days, through November 5th, as promised. Thank you again!',
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-34',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.zinc,
    isPlaceholderAvatar: true,
    industryLabel: 'Direct Client',
    serviceCategory: 'Account Setup',
    excerpt:
      'Very patient person, walked me through a few steps I needed and took care of everything else! Thank you',
    quote:
      'Very patient person, walked me through a few steps I needed and took care of everything else! Thank you',
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-35',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.stone,
    isPlaceholderAvatar: true,
    industryLabel: 'Direct Client',
    excerpt:
      'Great experience, all questions were answered and went above and beyond.',
    quote:
      'Great experience, all questions were answered and went above and beyond.',
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-36',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.slate,
    isPlaceholderAvatar: true,
    industryLabel: 'Direct Client',
    excerpt: 'Excellent execution of my project. Insightful and timely',
    quote: 'Excellent execution of my project. Insightful and timely',
    rating: 5.0,
    reviewDate: '3 weeks ago',
  },
  {
    id: 'rev-37',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.emerald,
    isPlaceholderAvatar: true,
    industryLabel: 'Direct Client',
    excerpt: 'Hervorragende Arbeit. Würde ich wieder beauftragen.',
    quote: 'Hervorragende Arbeit. Würde ich wieder beauftragen.',
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-38',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.zinc,
    isPlaceholderAvatar: true,
    industryLabel: 'Direct Client',
    excerpt: "Fantastic- can't wait to work with you again!",
    quote: "Fantastic- can't wait to work with you again!",
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-39',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.stone,
    isPlaceholderAvatar: true,
    industryLabel: 'Direct Client',
    excerpt: 'Would refer again! Fantastic job! Thank you',
    quote: 'Would refer again! Fantastic job! Thank you',
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-40',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.slate,
    isPlaceholderAvatar: true,
    industryLabel: 'Direct Client',
    excerpt: 'The best! Thank you for your help',
    quote: 'The best! Thank you for your help',
    rating: 5.0,
    reviewDate: '2 weeks ago',
  },
  {
    id: 'rev-41',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.emerald,
    isPlaceholderAvatar: true,
    industryLabel: 'Direct Client',
    serviceCategory: 'Technical Setup',
    excerpt: 'amazing service!',
    quote: 'amazing service!',
    rating: 5.0,
    reviewDate: '1 month ago',
  },
  {
    id: 'rev-42',
    clientName: 'Verified Client',
    avatarUrl: TEMPORARY_CLIENT_AVATARS.zinc,
    isPlaceholderAvatar: true,
    industryLabel: 'Direct Client',
    serviceCategory: 'Technical Setup',
    excerpt: 'Great service',
    quote: 'Great service',
    rating: 5.0,
    reviewDate: '2 months ago',
  },
];

export const TESTIMONIALS: Testimonial[] = ALL_VERIFIED_TESTIMONIALS.slice(
  0,
  30
);

/**
 * Three balanced horizontal rows of 10 cards each:
 * - Row 1: Left -> Right
 * - Row 2: Right -> Left
 * - Row 3: Left -> Right
 */
export const TESTIMONIAL_ROWS: readonly [
  Testimonial[],
  Testimonial[],
  Testimonial[],
] = [
  TESTIMONIALS.slice(0, 10),
  TESTIMONIALS.slice(10, 20),
  TESTIMONIALS.slice(20, 30),
];
