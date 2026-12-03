import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ExternalLink, Flame } from 'lucide-react';
import { MagicLoadingScreen } from './MagicLoadingScreen';

interface AlkaViewProps {
  onExit: () => void;
}

const BALTIC_GODS_URL = 'https://baltic-gods.lt/';

export const AlkaView: React.FC<AlkaViewProps> = ({ onExit }) => {
  const [loadPhase, setLoadPhase] = useState<'loading' | 'revealing' | 'ready'>('loading');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onExit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [onExit]);

  const handleIframeLoad = () => {
    setLoadPhase('revealing');
    timerRef.current = window.setTimeout(() => {
      setLoadPhase('ready');
    }, 780);
  };

  return (
    <div className="relative w-screen h-dvh-safe flex flex-col bg-[#15120f] text-amber-100 overflow-hidden">
      {/* Compact Sticky Top Bar */}
      <header className="shrink-0 z-20 border-b border-amber-900/45 bg-[#171310]/95 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
        <div className="px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-lg bg-amber-950/70 hover:bg-amber-900/80 border border-amber-500/40 text-amber-100 text-xs sm:text-sm font-readable font-medium transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-amber-300" />
            <span className="hidden sm:inline">Grįžti į miestelį</span>
            <span className="sm:hidden">Miestelis</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 text-amber-200 min-w-0">
            <Flame className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="font-display text-xs sm:text-sm md:text-base font-bold tracking-wide truncate">
              <span className="hidden sm:inline">Alka · Baltų dievai</span>
              <span className="sm:hidden">Alka</span>
            </span>
          </div>

          <a
            href={BALTIC_GODS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-stone-900/80 hover:bg-stone-800 border border-stone-700/80 text-stone-200 hover:text-amber-100 text-xs sm:text-sm font-readable font-medium transition-colors shrink-0"
          >
            <span className="hidden sm:inline">Atidaryti naujame lange</span>
            <span className="sm:hidden">Atidaryti</span>
            <ExternalLink className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          </a>
        </div>
      </header>

      {/* Embedded Full-Area Iframe with Iris Portal reveal */}
      <div className="relative flex-1 w-full h-full bg-stone-950 overflow-hidden">
        {loadPhase !== 'ready' && (
          <div className="magic-loader-backdrop pointer-events-none absolute inset-0 z-0" />
        )}

        <div
          className={`relative w-full h-full z-10 ${
            loadPhase === 'ready'
              ? ''
              : `magic-iris-scene ${
                  loadPhase === 'revealing' ? 'magic-iris-open' : 'magic-iris-closed'
                }`
          }`}
        >
          <iframe
            src={BALTIC_GODS_URL}
            title="Alka — Baltų dievai (baltic-gods.lt)"
            onLoad={handleIframeLoad}
            className="w-full h-full border-0 bg-stone-950"
            allow="fullscreen"
          />
        </div>

        {loadPhase !== 'ready' && (
          <MagicLoadingScreen
            title="Alka · Baltų dievai"
            subtitle="Kraunama baltic-gods.lt…"
            isRevealing={loadPhase === 'revealing'}
            transparentBackdrop
            className="z-20"
          />
        )}
      </div>
    </div>
  );
};
