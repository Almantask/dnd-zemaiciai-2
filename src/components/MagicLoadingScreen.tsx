import React from 'react';

interface MagicLoadingScreenProps {
  /** Destination name displayed beneath the arcane astrolabe. */
  title?: string;
  /** Atmospheric Lithuanian status line. */
  subtitle?: string;
  /** When true, triggers the Iris Portal shockwave ring and dissolves the astrolabe emblem. */
  isRevealing?: boolean;
  /** Faster dissolve duration for already-cached images. */
  fastReveal?: boolean;
  /**
   * When true, omits the opaque obsidian backdrop so a lower layer can hold the backdrop
   * while the destination scene opens through an expanding circular `clip-path` portal.
   */
  transparentBackdrop?: boolean;
  /** Additional positioning/z-index classes for the outer overlay. */
  className?: string;
}

const ASTROLABE_MOTES: Array<{
  left: string;
  top: string;
  size: string;
  color: string;
  dur: string;
  del: string;
  dx: string;
}> = [
  { left: '20%', top: '62%', size: 'w-1 h-1', color: 'bg-amber-200', dur: '2.6s', del: '0s', dx: '-6px' },
  { left: '76%', top: '68%', size: 'w-1.5 h-1.5', color: 'bg-amber-400/90', dur: '3.1s', del: '0.8s', dx: '8px' },
  { left: '54%', top: '74%', size: 'w-1 h-1', color: 'bg-violet-300', dur: '2.8s', del: '1.5s', dx: '-4px' },
  { left: '34%', top: '70%', size: 'w-1 h-1', color: 'bg-amber-300/85', dur: '3.3s', del: '0.4s', dx: '5px' },
  { left: '66%', top: '58%', size: 'w-1 h-1', color: 'bg-violet-200/85', dur: '2.9s', del: '1.9s', dx: '-7px' },
];

/**
 * Pure-CSS Arcane Astrolabe loading screen ("Burtų Astroliabija")
 * paired with the Iris Portal ("Portalo Žiedas") shockwave reveal.
 * Uses zero raster textures or image assets and is tuned for smooth 60fps
 * performance on both desktop and mobile (portrait & landscape) viewports.
 */
export const MagicLoadingScreen: React.FC<MagicLoadingScreenProps> = ({
  title,
  subtitle = 'Atveriamos durys…',
  isRevealing = false,
  fastReveal = false,
  transparentBackdrop = false,
  className = 'z-[70]',
}) => {
  const emblemDurationClass = fastReveal ? 'duration-300' : 'duration-500';
  const shockwaveClass = isRevealing
    ? fastReveal
      ? 'magic-iris-shockwave-fast'
      : 'magic-iris-shockwave-active'
    : '';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy={!isRevealing}
      style={{ contain: 'layout paint' }}
      className={`absolute inset-0 overflow-hidden select-none overscroll-none ${
        transparentBackdrop ? '' : 'magic-loader-backdrop'
      } ${isRevealing ? 'pointer-events-none' : 'touch-none'} ${className}`}
    >
      {/* Expanding golden-violet Iris Portal shockwave ring */}
      <div className={`magic-iris-shockwave ${shockwaveClass}`} />

      {/* Centered astrolabe emblem, corner hairlines & destination caption */}
      <div
        style={{
          paddingTop: 'max(1rem, env(safe-area-inset-top, 0px))',
          paddingBottom: 'max(1rem, env(safe-area-inset-bottom, 0px))',
          paddingLeft: 'max(1.25rem, env(safe-area-inset-left, 0px))',
          paddingRight: 'max(1.25rem, env(safe-area-inset-right, 0px))',
        }}
        className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity ease-out ${emblemDurationClass} ${
          isRevealing ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* Subtle corner manuscript hairlines (respecting mobile safe-area notches) */}
        <div
          className="pointer-events-none absolute opacity-40"
          style={{
            top: 'max(0.875rem, env(safe-area-inset-top, 0px))',
            bottom: 'max(0.875rem, env(safe-area-inset-bottom, 0px))',
            left: 'max(0.875rem, env(safe-area-inset-left, 0px))',
            right: 'max(0.875rem, env(safe-area-inset-right, 0px))',
          }}
        >
          <span className="absolute top-0 left-0 w-4 h-4 sm:w-5 sm:h-5 border-t border-l border-amber-500/45" />
          <span className="absolute top-0 right-0 w-4 h-4 sm:w-5 sm:h-5 border-t border-r border-amber-500/45" />
          <span className="absolute bottom-0 left-0 w-4 h-4 sm:w-5 sm:h-5 border-b border-l border-amber-500/45" />
          <span className="absolute bottom-0 right-0 w-4 h-4 sm:w-5 sm:h-5 border-b border-r border-amber-500/45" />
        </div>

        {/* Pure-CSS Arcane Astrolabe (compact on small portrait & short landscape phones) */}
        <div
          className={`relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 [@media(max-height:460px)]:w-24 [@media(max-height:460px)]:h-24 flex items-center justify-center transition-transform ease-out ${emblemDurationClass} ${
            isRevealing ? 'scale-125' : 'scale-100'
          }`}
        >
          {/* Soft ambient core halo */}
          <div
            className="absolute -inset-5 sm:-inset-6 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(245, 158, 11, 0.16) 0%, rgba(124, 58, 237, 0.08) 45%, transparent 72%)',
            }}
          />

          {/* Outer broken golden-violet conic ring */}
          <div className="magic-astro-outer absolute inset-0 rounded-full" />

          {/* Counter-rotating compass degree ticks */}
          <div className="magic-astro-ticks absolute inset-2.5 sm:inset-3 rounded-full" />

          {/* Dashed inner orbit ring */}
          <div className="magic-astro-inner absolute inset-5 sm:inset-6 rounded-full" />

          {/* 8-pointed arcane geometric star (overlapping rotated CSS squares) */}
          <div className="absolute w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 [@media(max-height:460px)]:w-9 [@media(max-height:460px)]:h-9 border border-amber-400/35 rotate-45" />
          <div className="absolute w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 [@media(max-height:460px)]:w-9 [@media(max-height:460px)]:h-9 border border-amber-300/20" />

          {/* Pulsing central diamond sigil */}
          <div className="magic-astro-core w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 bg-gradient-to-br from-amber-100 via-amber-400 to-amber-600 rounded-[2px]" />

          {/* Rising CSS starlight motes */}
          {ASTROLABE_MOTES.map((mote, idx) => (
            <span
              key={idx}
              className={`magic-astro-mote absolute rounded-full pointer-events-none ${mote.size} ${mote.color}`}
              style={
                {
                  left: mote.left,
                  top: mote.top,
                  '--astro-dur': mote.dur,
                  '--astro-del': mote.del,
                  '--astro-dx': mote.dx,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Destination title + subtitle + golden shimmer line */}
        <div
          className={`mt-4 sm:mt-6 [@media(max-height:460px)]:mt-3 text-center max-w-[85vw] sm:max-w-sm transition-transform ease-out ${emblemDurationClass} ${
            isRevealing ? 'translate-y-2' : 'translate-y-0'
          }`}
        >
          {title && (
            <div className="font-display text-amber-200 text-xs sm:text-sm md:text-base font-semibold tracking-[0.14em] sm:tracking-[0.22em] leading-snug uppercase drop-shadow-[0_2px_10px_rgba(245,158,11,0.3)]">
              {title}
            </div>
          )}
          <div className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-amber-100/60 tracking-wide sm:tracking-wider font-serif italic">
            {subtitle}
          </div>

          {/* Hairline golden shimmer */}
          <div className="mt-3 sm:mt-3.5 mx-auto w-32 sm:w-44 h-[1.5px] bg-amber-900/45 rounded-full overflow-hidden relative">
            <div className="magic-astro-shimmer absolute inset-y-0 w-14 sm:w-16 bg-gradient-to-r from-transparent via-amber-300/90 to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
};
