import React from 'react';

/**
 * Shared 1:1 square frame for every Case Study image (featured cards, regular
 * cards, portfolio page cards, popup visuals). Images are never cropped:
 * `object-contain` keeps every metric visible, and the navy gradient matches
 * the campaign artwork so any letterboxing looks intentional.
 */

const escapeSvgText = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const buildCaseStudyFallbackSvg = (title: string, metric: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
    <rect width="800" height="800" fill="#0B1644"/>
    <rect x="40" y="40" width="720" height="720" rx="32" fill="#111827" stroke="#1F2937" stroke-width="2"/>
    <text x="90" y="150" fill="#9CA3AF" font-family="monospace" font-size="18" letter-spacing="2">ZAHIDUL ISLAM · VERIFIED CAMPAIGN</text>
    <text x="90" y="420" fill="#FFFFFF" font-family="sans-serif" font-size="96" font-weight="800">${escapeSvgText(metric)}</text>
    <text x="90" y="490" fill="#34D399" font-family="sans-serif" font-size="26" font-weight="600">${escapeSvgText(title).slice(0, 48)}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const buildPortfolioSrcSet = (src?: string | null): string | undefined => {
  if (!src) return undefined;
  if (!src.startsWith('/assets/portfolio/') || !src.endsWith('.webp')) {
    return undefined;
  }
  if (src.endsWith('-640w.webp')) return undefined;
  const variant640 = `${src.slice(0, -5)}-640w.webp`;
  return `${variant640} 640w, ${src} 1000w`;
};

interface CaseStudyImageFrameProps {
  src?: string | null;
  alt: string;
  fallbackTitle: string;
  fallbackMetric: string;
  loading?: 'eager' | 'lazy';
  /** Size hint (px) for the intrinsic width/height attributes. */
  sizeHint?: number;
  /** Optional responsive sizes attribute override. */
  sizes?: string;
  /** Rounded corner + border classes, so each context can match its card. */
  className?: string;
  /** Enable the subtle hover zoom when the parent has the `group` class. */
  hoverZoom?: boolean;
  children?: React.ReactNode;
}

export const CaseStudyImageFrame: React.FC<CaseStudyImageFrameProps> = ({
  src,
  alt,
  fallbackTitle,
  fallbackMetric,
  loading = 'lazy',
  sizeHint = 640,
  sizes,
  className = 'rounded-[16px] sm:rounded-[18px] border border-zinc-900/10',
  hoverZoom = true,
  children,
}) => {
  const responsiveSrcSet = buildPortfolioSrcSet(src);
  const resolvedSizes = responsiveSrcSet
    ? (sizes ??
      (sizeHint >= 720
        ? '(max-width: 640px) 92vw, (max-width: 1024px) 52vw, 520px'
        : '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px'))
    : undefined;

  return (
    <div
      data-case-image-frame="true"
      className={`relative block w-full aspect-square shrink-0 overflow-hidden bg-[#0B1644] bg-gradient-to-br from-[#0D2378] via-[#0B1644] to-[#1A1443] ${className}`}
    >
      <img
        src={src ?? buildCaseStudyFallbackSvg(fallbackTitle, fallbackMetric)}
        srcSet={responsiveSrcSet}
        sizes={resolvedSizes}
        alt={alt}
        width={sizeHint}
        height={sizeHint}
        loading={loading}
        decoding="async"
        fetchPriority={loading === 'eager' ? 'high' : undefined}
        onError={(e) => {
          const target = e.currentTarget;
          target.onerror = null;
          target.removeAttribute('srcset');
          target.src = buildCaseStudyFallbackSvg(fallbackTitle, fallbackMetric);
        }}
        className={`absolute inset-0 block w-full h-full object-contain object-center select-none ${
          hoverZoom
            ? 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.02]'
            : ''
        }`}
      />
      {children}
    </div>
  );
};

export default CaseStudyImageFrame;
