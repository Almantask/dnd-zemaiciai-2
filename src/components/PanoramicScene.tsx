import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

export type CoverBox = {
  left: number;
  top: number;
  width: number;
  height: number;
};

const EMPTY_BOX: CoverBox = { left: 0, top: 0, width: 0, height: 0 };

/**
 * Shared responsive wrapper for full-bleed 16:9 illustrated scenes (Town, Tavern, Archive).
 *
 * - On desktop / landscape viewports: behaves identically to full-screen `object-cover`,
 *   mapping percentage coordinates onto the rendered cover rectangle.
 * - On narrow / portrait mobile viewports: enables smooth horizontal touch panning across
 *   the full uncropped illustration so every hotspot and ambient effect remains reachable
 *   and pixel-locked to the painting.
 */
interface PanoramicSceneProps {
  imageSrc: string;
  imageAlt: string;
  aspectRatio?: number;
  /** Initial horizontal scroll ratio (0 = far left, 0.5 = center, 1 = far right) on mobile. */
  initialScrollRatio?: number;
  /** Ambient effects rendered inside the illustration box (moves with pan). */
  ambientLayer?: React.ReactNode;
  /** Vignette CSS background applied over the scene viewport. */
  vignetteBackground?: string;
  /** Interactive hotspots & labels rendered inside the pixel-aligned illustration box. */
  renderHotspots: (box: CoverBox, isMobilePan: boolean) => React.ReactNode;
  /** Fixed UI overlays (headers, bottom mobile dock, modals, exit zone) pinned to viewport. */
  children?: React.ReactNode;
}

export const PanoramicScene: React.FC<PanoramicSceneProps> = ({
  imageSrc,
  imageAlt,
  aspectRatio = 2752 / 1536,
  initialScrollRatio = 0.5,
  ambientLayer,
  vignetteBackground = 'radial-gradient(circle at center, transparent 58%, rgba(12, 10, 9, 0.68) 100%)',
  renderHotspots,
  children,
}) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const initializedScrollRef = useRef(false);

  const [viewport, setViewport] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const update = () => {
      setViewport({ width: el.clientWidth, height: el.clientHeight });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Switch to horizontal touch-panning when viewport is narrow/portrait
  const isMobilePan =
    viewport.width > 0 &&
    viewport.height > 0 &&
    (viewport.width < 768 || viewport.width / viewport.height < 1.05);

  const canvasWidth =
    isMobilePan && viewport.height > 0
      ? Math.max(viewport.width, Math.round(viewport.height * aspectRatio))
      : viewport.width;
  const canvasHeight = viewport.height;

  // Compute exact coverBox within the canvas
  let box: CoverBox = EMPTY_BOX;
  if (canvasWidth > 0 && canvasHeight > 0) {
    if (isMobilePan) {
      box = { left: 0, top: 0, width: canvasWidth, height: canvasHeight };
    } else if (canvasWidth / canvasHeight > aspectRatio) {
      const height = canvasWidth / aspectRatio;
      box = { left: 0, top: (canvasHeight - height) / 2, width: canvasWidth, height };
    } else {
      const width = canvasHeight * aspectRatio;
      box = { left: (canvasWidth - width) / 2, top: 0, width, height: canvasHeight };
    }
  }

  // Center initial pan position once when entering mobile panoramic mode
  useEffect(() => {
    if (!isMobilePan) {
      initializedScrollRef.current = false;
      return;
    }
    const scroller = scrollerRef.current;
    if (!scroller || initializedScrollRef.current || canvasWidth <= viewport.width) return;

    const maxScroll = canvasWidth - viewport.width;
    scroller.scrollLeft = Math.round(maxScroll * initialScrollRatio);
    initializedScrollRef.current = true;
  }, [isMobilePan, canvasWidth, viewport.width, initialScrollRatio]);

  return (
    <div
      ref={viewportRef}
      className="relative w-screen h-dvh-safe bg-stone-950 overflow-hidden select-none"
    >
      {/* Pannable / Full-Bleed Scene Layer */}
      <div
        ref={scrollerRef}
        className={`relative w-full h-full ${
          isMobilePan
            ? 'overflow-x-auto overflow-y-hidden no-scrollbar touch-pan-x'
            : 'overflow-hidden'
        }`}
        style={isMobilePan ? { WebkitOverflowScrolling: 'touch' } : undefined}
      >
        <div
          className="relative h-full"
          style={{
            width: canvasWidth > 0 ? `${canvasWidth}px` : '100%',
          }}
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full h-full object-cover object-center"
            draggable={false}
          />

          {/* Ambient animations stay locked to the painted scene even while panning */}
          {ambientLayer}

          {/* Hotspots & floating badges aligned to the exact painted illustration */}
          {box.width > 0 && (
            <div
              className="absolute z-20"
              style={{
                left: box.left,
                top: box.top,
                width: box.width,
                height: box.height,
              }}
            >
              {renderHotspots(box, isMobilePan)}
            </div>
          )}
        </div>
      </div>

      {/* Subtle viewport-pinned edge vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-[15]"
        style={{ background: vignetteBackground }}
      />

      {/* Viewport-pinned HUD, mobile quick-bar, modals & exit zone */}
      {children}
    </div>
  );
};
