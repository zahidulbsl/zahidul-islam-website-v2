import React from 'react';

const CLIENT_AVATARS = [
  {
    src: '/assets/clients/client-avatar-1.webp',
    alt: 'Verified international client',
    imgClassName: 'w-full h-full object-cover object-[50%_20%]',
    zClassName: 'z-10',
  },
  {
    src: '/assets/clients/client-avatar-2.webp',
    alt: 'Verified international client',
    imgClassName: 'w-full h-full object-cover object-[44%_20%]',
    zClassName: 'z-20 -ml-2.5',
  },
  {
    src: '/assets/clients/client-avatar-3.webp',
    alt: 'Verified international client',
    imgClassName: 'w-full h-full object-cover object-center scale-[1.22]',
    zClassName: 'z-30 -ml-2.5',
  },
  {
    src: '/assets/clients/client-avatar-4.webp',
    alt: 'Verified international client',
    imgClassName: 'w-full h-full object-cover object-[49%_28%] scale-[1.35]',
    zClassName: 'z-40 -ml-2.5',
  },
] as const;

const ANNOUNCEMENT_MESSAGES = [
  'Stop guessing which ads work. Make budget decisions backed by accurate conversion tracking.',
  'Google Ads & Meta Ads — Disciplined management focused on qualified calls, leads, and sales.',
  'Fix missing conversion signals with Google Tag Manager, GA4, and Meta Conversions API.',
  "Running Google Shopping or Performance Max? Let's tighten your product feed and cut query waste.",
  'Need consistent local inquiries? Territory-locked Search and qualifying lead funnels.',
  'Direct 1-on-1 collaboration with Zahidul Islam — full account ownership and zero agency handoffs.',
];

export const ContactAnnouncementBanner: React.FC = () => {
  const renderMessageSequence = () => (
    <div className="flex shrink-0 items-center gap-6 sm:gap-8 pr-6 sm:pr-8 select-none">
      {ANNOUNCEMENT_MESSAGES.map((msg, idx) => (
        <React.Fragment key={idx}>
          <span className="font-display text-xs sm:text-sm md:text-[14.5px] font-semibold text-white tracking-tight whitespace-nowrap">
            {msg}
          </span>
          <span className="text-lime-400 text-xs sm:text-sm shrink-0 font-bold select-none">
            ✦
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Announcement"
      className="bg-[#FAFAFA] pt-0 pb-10 sm:pb-12 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="group relative w-full rounded-full bg-[#09090D] py-3 sm:py-3.5 px-4 sm:px-6 md:px-7 flex items-center gap-3 sm:gap-4 md:gap-5 shadow-[0_12px_35px_rgba(9,9,11,0.16)] border border-black/10 overflow-hidden"
          title="Zahidul Islam | Google Ads & Meta Ads Specialist"
        >
          {/* Overlapping Real Client Avatars + 50+ Clients Badge */}
          <div
            data-testid="announcement-client-avatars"
            className="flex items-center shrink-0 z-20"
          >
            {CLIENT_AVATARS.map((avatar) => (
              <div
                key={avatar.src}
                className={`relative ${avatar.zClassName} w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-[#09090D] ring-1 ring-white/20 bg-zinc-900 shrink-0 shadow-xs`}
              >
                <img
                  src={avatar.src}
                  alt={avatar.alt}
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className={avatar.imgClassName}
                />
              </div>
            ))}

            <div
              className="relative z-50 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-[#09090D] flex items-center justify-center font-mono text-[9px] sm:text-[10px] font-extrabold border-2 border-[#09090D] -ml-2.5 shrink-0 shadow-xs whitespace-nowrap"
              title="50+ international clients served"
            >
              50+
            </div>
          </div>

          {/* Vertical Divider */}
          <div className="h-5 sm:h-6 w-px bg-white/15 shrink-0 z-10" />

          {/* Announcement Ticker */}
          <div className="flex-1 min-w-0 overflow-hidden relative [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,1)_3%,rgba(0,0,0,1)_97%,transparent_100%)]">
            <div className="flex w-max group-hover:[animation-play-state:paused]">
              <div
                className="flex shrink-0 items-center animate-marquee group-hover:[animation-play-state:paused]"
                style={{ animationDuration: '58s' }}
              >
                {renderMessageSequence()}
              </div>

              <div
                aria-hidden="true"
                className="flex shrink-0 items-center animate-marquee group-hover:[animation-play-state:paused]"
                style={{ animationDuration: '58s' }}
              >
                {renderMessageSequence()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactAnnouncementBanner;
