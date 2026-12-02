import React, { useEffect, useState } from 'react';
import { ArrowLeft, ExternalLink, Flame, Loader2 } from 'lucide-react';

interface AlkaViewProps {
  onExit: () => void;
}

const BALTIC_GODS_URL = 'https://baltic-gods.lt/';

export const AlkaView: React.FC<AlkaViewProps> = ({ onExit }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onExit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onExit]);

  return (
    <div className="relative w-screen h-screen flex flex-col bg-[#15120f] text-amber-100 overflow-hidden">
      {/* Compact Sticky Top Bar */}
      <header className="shrink-0 z-20 border-b border-amber-900/45 bg-[#171310]/95 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
        <div className="px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-950/70 hover:bg-amber-900/80 border border-amber-500/40 text-amber-100 text-sm font-readable font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-amber-300" />
            <span>Grįžti į miestelį</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-amber-200">
            <Flame className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="font-display text-sm md:text-base font-bold tracking-wide">
              Alka · Baltų dievai
            </span>
          </div>

          <a
            href={BALTIC_GODS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-900/80 hover:bg-stone-800 border border-stone-700/80 text-stone-200 hover:text-amber-100 text-xs sm:text-sm font-readable font-medium transition-colors"
          >
            <span className="hidden xs:inline sm:inline">Atidaryti naujame lange</span>
            <ExternalLink className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          </a>
        </div>
      </header>

      {/* Embedded Full-Area Iframe */}
      <div className="relative flex-1 w-full h-full bg-stone-950">
        {isLoading && (
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#15120f] text-amber-200/90">
            <Loader2 className="w-7 h-7 text-amber-400 animate-spin" />
            <span className="font-readable text-sm">Kraunama baltic-gods.lt…</span>
          </div>
        )}

        <iframe
          src={BALTIC_GODS_URL}
          title="Alka — Baltų dievai (baltic-gods.lt)"
          onLoad={() => setIsLoading(false)}
          className="w-full h-full border-0 bg-stone-950"
          allow="fullscreen"
        />
      </div>
    </div>
  );
};
