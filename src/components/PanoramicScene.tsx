import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MagicLoadingScreen } from './MagicLoadingScreen';

export type CoverBox = {
  left: number;
  top: number;
  width: number;
  height: number;
};

const EMPTY_BOX: CoverBox = { left: 0, top: 0, width: 0, height: 0 };

type LoadPhase = 'loading' | 'revealing' | 'ready';

/**
 * Shared responsive wrapper for full-bleed 16:9 illustrated scenes (Town, Tavern, Archive).
 *
 * - On desktop / landscape viewports: behaves identically to full-screen `object-cover`,
 *   mapping percentage coordinates onto the rendered cover rectangle.
 * - On narrow / portrait mobile viewports: enables smooth horizontal touch panning across
 *   the full uncropped illustration so every hotspot and ambient effect remains reachable
 *   and pixel-locked to the painting.
 * - Shows a pure-CSS Arcane Astrolabe loading screen while the scene illustration downloads
 *   and decodes, then dissolves smoothly into the painted scene.
 */
interface PanoramicSceneProps {
  imageSrc: string;
  imageAlt: string;
  /** Optional display title shown on the magic loading screen (defaults to `imageAlt`). */
  loadingTitle?: string;
  /** Optional atmospheric subtitle shown on the magic loading screen. */
  loadingSubtitle?: string;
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
  loadingTitle,
  loadingSubtitle = 'Atveriamos durys…',
  aspectRatio = 2752 / 1536,
  initialScrollRatio = 0.5,
  ambientLayer,
  vignetteBackground = 'radial-gradient(circle at center, transparent 58%, rgba(12, 10, 9, 0.68) 100%)',
  renderHotspots,
  children,
}) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const initializedScrollRef = useRef(false);
  const loadStartRef = useRef<number>(0);
  const revealTriggeredRef = useRef<boolean>(false);
  const timersRef = useRef<number[]>([]);

  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [loadPhase, setLoadPhase] = useState<LoadPhase>('loading');
  const [fastReveal, setFastReveal] = useState(false);
  const [panEdges, setPanEdges] = useState({ canLeft: false, canRight: false });
  const [isDraggingPan, setIsDraggingPan] = useState(false);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
    didDrag: boolean;
  }>({ active: false, startX: 0, startScrollLeft: 0, didDrag: false });
  const loadTokenRef = useRef(0);
  const rafIdsRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    rafIdsRef.current.forEach((id) => window.cancelAnimationFrame(id));
    rafIdsRef.current = [];
  }, []);

  const triggerReveal = useCallback(
    (isCached: boolean, token: number) => {
      if (token !== loadTokenRef.current || revealTriggeredRef.current) return;
      revealTriggeredRef.current = true;

      const elapsed = performance.now() - loadStartRef.current;
      // Avoid jarring 1-frame flicker on quick network loads; keep cached loads snappy
      const minDisplayMs = isCached ? 0 : 300;
      const waitBeforeReveal = Math.max(0, minDisplayMs - elapsed);
      const portalDurationMs = isCached ? 500 : 780;

      setFastReveal(isCached);

      const beginDissolve = () => {
        if (token !== loadTokenRef.current) return;
        setLoadPhase('revealing');
        const finishTimer = window.setTimeout(() => {
          if (token === loadTokenRef.current) {
            setLoadPhase('ready');
          }
        }, portalDurationMs);
        timersRef.current.push(finishTimer);
      };

      if (waitBeforeReveal === 0) {
        // Double rAF ensures the closed iris frame paints before opening the portal
        const raf1 = window.requestAnimationFrame(() => {
          const raf2 = window.requestAnimationFrame(beginDissolve);
          rafIdsRef.current.push(raf2);
        });
        rafIdsRef.current.push(raf1);
      } else {
        const startTimer = window.setTimeout(beginDissolve, waitBeforeReveal);
        timersRef.current.push(startTimer);
      }
    },
    []
  );

  const finishWithDecode = useCallback(
    (img: HTMLImageElement | null, isCached: boolean, token: number) => {
      const done = () => {
        triggerReveal(isCached, token);
      };

      if (img && typeof img.decode === 'function') {
        img.decode().then(done, done);
      } else {
        done();
      }
    },
    [triggerReveal]
  );

  // Track image readiness cleanly on mount and whenever imageSrc changes
  useLayoutEffect(() => {
    const token = ++loadTokenRef.current;
    clearTimers();
    revealTriggeredRef.current = false;
    loadStartRef.current = performance.now();
    setLoadPhase('loading');
    setFastReveal(false);

    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      finishWithDecode(img, true, token);
    }

    // Safety fallback so a stalled/offline image can never lock the screen indefinitely
    const safetyTimer = window.setTimeout(() => {
      triggerReveal(false, token);
    }, 10000);
    timersRef.current.push(safetyTimer);

    return () => {
      loadTokenRef.current += 1;
      clearTimers();
    };
  }, [imageSrc, clearTimers, finishWithDecode, triggerReveal]);

  const handleImageLoad = useCallback(() => {
    const img = imgRef.current;
    const token = loadTokenRef.current;
    const isCached = performance.now() - loadStartRef.current < 45;
    finishWithDecode(img, isCached, token);
  }, [finishWithDecode]);

  const handleImageError = useCallback(() => {
    triggerReveal(false, loadTokenRef.current);
  }, [triggerReveal]);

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

  // Enable horizontal panning whenever the viewport is narrower than the painting's aspect ratio
  // (portrait mobile, tablets, 4:3 or split-screen desktop windows) so edge hotspots never clip.
  const isMobilePan =
    viewport.width > 0 &&
    viewport.height > 0 &&
    (viewport.width < 768 || viewport.width / viewport.height < aspectRatio - 0.04);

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

  const updatePanEdges = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller || !isMobilePan || canvasWidth <= viewport.width + 2) {
      setPanEdges((prev) =>
        prev.canLeft || prev.canRight ? { canLeft: false, canRight: false } : prev
      );
      return;
    }
    const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    const canLeft = scroller.scrollLeft > 8;
    const canRight = scroller.scrollLeft < maxScroll - 8;
    setPanEdges((prev) =>
      prev.canLeft === canLeft && prev.canRight === canRight ? prev : { canLeft, canRight }
    );
  }, [isMobilePan, canvasWidth, viewport.width]);

  // Center initial pan position once when entering panoramic mode (and reset when leaving)
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!isMobilePan) {
      initializedScrollRef.current = false;
      if (scroller && scroller.scrollLeft !== 0) {
        scroller.scrollLeft = 0;
      }
      updatePanEdges();
      return;
    }
    if (!scroller || canvasWidth <= viewport.width) {
      updatePanEdges();
      return;
    }
    if (!initializedScrollRef.current) {
      const maxScroll = canvasWidth - viewport.width;
      scroller.scrollLeft = Math.round(maxScroll * initialScrollRatio);
      initializedScrollRef.current = true;
    }
    updatePanEdges();
  }, [isMobilePan, canvasWidth, viewport.width, initialScrollRatio, updatePanEdges]);

  const scrollPanBy = useCallback(
    (direction: -1 | 1) => {
      const scroller = scrollerRef.current;
      if (!scroller) return;
      const step = Math.max(220, Math.round(viewport.width * 0.42));
      scroller.scrollBy({ left: direction * step, behavior: 'smooth' });
    },
    [viewport.width]
  );

  // Desktop mouse click-and-drag panning when the scene is horizontally pannable
  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isMobilePan || e.pointerType !== 'mouse' || e.button !== 0) return;
      const scroller = scrollerRef.current;
      if (!scroller || scroller.scrollWidth <= scroller.clientWidth + 2) return;
      dragStateRef.current = {
        active: true,
        startX: e.clientX,
        startScrollLeft: scroller.scrollLeft,
        didDrag: false,
      };
    },
    [isMobilePan]
  );

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;
    const dx = e.clientX - drag.startX;
    if (!drag.didDrag && Math.abs(dx) > 6) {
      drag.didDrag = true;
      setIsDraggingPan(true);
    }
    if (drag.didDrag && scrollerRef.current) {
      scrollerRef.current.scrollLeft = drag.startScrollLeft - dx;
    }
  }, []);

  const endMouseDrag = useCallback(() => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDraggingPan(false);
    if (dragStateRef.current.didDrag) {
      window.setTimeout(() => {
        dragStateRef.current.didDrag = false;
      }, 0);
    }
  }, []);

  const handleClickCapture = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (dragStateRef.current.didDrag) {
      e.preventDefault();
      e.stopPropagation();
      dragStateRef.current.didDrag = false;
    }
  }, []);

  const isSceneVisible = loadPhase !== 'loading';
  const irisLayerClass =
    loadPhase === 'ready'
      ? ''
      : `magic-iris-scene ${fastReveal ? 'magic-iris-fast' : ''} ${
          loadPhase === 'revealing' ? 'magic-iris-open' : 'magic-iris-closed'
        }`;

  return (
    <div
      ref={viewportRef}
      className="relative w-screen h-dvh-safe bg-stone-950 overflow-hidden select-none"
    >
      {/* Layer 0: Obsidian backdrop behind the circular iris portal while loading/revealing */}
      {loadPhase !== 'ready' && (
        <div className="magic-loader-backdrop pointer-events-none absolute inset-0 z-0" />
      )}

      {/* Layer 1: Iris-Portal Clipped Scene & Edge Vignette (isolated so hotspots never overlap HUD docks) */}
      <div className={`relative z-10 isolate w-full h-full ${irisLayerClass}`}>
        {/* Pannable / Full-Bleed Scene Layer */}
        <div
          ref={scrollerRef}
          onScroll={updatePanEdges}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endMouseDrag}
          onPointerCancel={endMouseDrag}
          onPointerLeave={endMouseDrag}
          onClickCapture={handleClickCapture}
          className={`relative w-full h-full ${
            isMobilePan
              ? `overflow-x-auto overflow-y-hidden no-scrollbar touch-pan-x ${
                  isDraggingPan ? 'cursor-grabbing' : 'md:cursor-grab'
                }`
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
              ref={imgRef}
              src={imageSrc}
              alt={imageAlt}
              onLoad={handleImageLoad}
              onError={handleImageError}
              className="w-full h-full object-cover object-center"
              draggable={false}
            />

            {/* Ambient animations stay locked to the painted scene even while panning */}
            {isSceneVisible && ambientLayer}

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

        {/* Subtle Left / Right Pan Controls when the scene extends off-screen */}
        {isMobilePan && loadPhase === 'ready' && panEdges.canLeft && (
          <button
            type="button"
            onClick={() => scrollPanBy(-1)}
            aria-label="Slinkti vaizdą kairėn"
            title="Slinkti vaizdą kairėn"
            className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-[28] w-9 h-12 sm:w-10 sm:h-14 rounded-xl bg-stone-950/75 hover:bg-stone-900/95 border border-amber-600/60 hover:border-amber-400 text-amber-200 hover:text-amber-50 backdrop-blur-sm shadow-lg flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
        {isMobilePan && loadPhase === 'ready' && panEdges.canRight && (
          <button
            type="button"
            onClick={() => scrollPanBy(1)}
            aria-label="Slinkti vaizdą dešinėn"
            title="Slinkti vaizdą dešinėn"
            className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-[28] w-9 h-12 sm:w-10 sm:h-14 rounded-xl bg-stone-950/75 hover:bg-stone-900/95 border border-amber-600/60 hover:border-amber-400 text-amber-200 hover:text-amber-50 backdrop-blur-sm shadow-lg flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Layer 2: Viewport-pinned HUD, mobile quick-bar, modals & exit zone */}
      <div
        className={`transition-opacity duration-300 ${
          loadPhase === 'loading'
            ? 'opacity-0 pointer-events-none'
            : loadPhase === 'revealing'
              ? 'opacity-100 delay-150'
              : 'opacity-100'
        }`}
      >
        {children}
      </div>

      {/* Layer 3: Pure-CSS Arcane Astrolabe + Expanding Iris Portal Shockwave */}
      {loadPhase !== 'ready' && (
        <MagicLoadingScreen
          title={loadingTitle ?? imageAlt}
          subtitle={loadingSubtitle}
          isRevealing={loadPhase === 'revealing'}
          fastReveal={fastReveal}
          transparentBackdrop
        />
      )}
    </div>
  );
};
