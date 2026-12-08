import React, { useEffect, useRef, useState } from 'react';
import { Dices, ExternalLink, X } from 'lucide-react';
import { MagicLoadingScreen } from './MagicLoadingScreen';

export const DICE_ROLLER_URL = 'https://almantask.github.io/dice-roller/';

interface DiceRollerModalProps {
  onClose: () => void;
}

export const DiceRollerModal: React.FC<DiceRollerModalProps> = ({ onClose }) => {
  const [loadPhase, setLoadPhase] = useState<'loading' | 'revealing' | 'ready'>('loading');
  const [timedOut, setTimedOut] = useState(false);
  const loadedRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);

    const fallbackTimer = window.setTimeout(() => {
      if (!loadedRef.current) {
        setTimedOut(true);
        setLoadPhase('ready');
      }
    }, 10000);

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      window.clearTimeout(fallbackTimer);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [onClose]);

  const handleIframeLoad = () => {
    loadedRef.current = true;
    setTimedOut(false);
    setLoadPhase('revealing');
    timerRef.current = window.setTimeout(() => {
      setLoadPhase('ready');
    }, 520);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Lošėjas — Kauliukų metimas"
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-stone-950/85 backdrop-blur-sm p-2 sm:p-5 md:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full h-full max-w-6xl flex flex-col rounded-2xl overflow-hidden border border-amber-700/60 bg-[#15120f] text-amber-100 shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
      >
        {/* Top Bar */}
        <header className="shrink-0 z-20 border-b border-amber-900/45 bg-[#171310]/95 backdrop-blur-md">
          <div className="px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2 text-amber-200 min-w-0">
              <Dices className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0" />
              <span className="font-display text-xs sm:text-sm md:text-base font-bold tracking-wide truncate">
                <span className="hidden sm:inline">Lošėjas · Kauliukų metimas</span>
                <span className="sm:hidden">Kauliukai</span>
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={DICE_ROLLER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-stone-900/80 hover:bg-stone-800 border border-stone-700/80 text-stone-200 hover:text-amber-100 text-xs sm:text-sm font-readable font-medium transition-colors"
              >
                <span className="hidden sm:inline">Atidaryti naujame lange</span>
                <span className="sm:hidden">Atidaryti</span>
                <ExternalLink className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              </a>

              <button
                type="button"
                onClick={onClose}
                aria-label="Uždaryti kauliukų metimą"
                className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-amber-950/75 hover:bg-amber-900/85 border border-amber-500/45 text-amber-100 text-xs sm:text-sm font-readable font-medium transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 text-amber-300" />
                <span className="hidden sm:inline">Uždaryti</span>
              </button>
            </div>
          </div>
        </header>

        {/* Embedded Iframe Area */}
        <div className="relative flex-1 w-full h-full bg-stone-950 overflow-hidden">
          {loadPhase !== 'ready' && (
            <div className="magic-loader-backdrop pointer-events-none absolute inset-0 z-0" />
          )}

          <div
            className={`relative w-full h-full z-10 ${
              loadPhase === 'ready'
                ? ''
                : `magic-iris-scene magic-iris-fast ${
                    loadPhase === 'revealing' ? 'magic-iris-open' : 'magic-iris-closed'
                  }`
            }`}
          >
            <iframe
              src={DICE_ROLLER_URL}
              title="Kauliukų metimas (dice-roller)"
              onLoad={handleIframeLoad}
              className="w-full h-full border-0 bg-stone-950"
              allow="fullscreen"
            />
          </div>

          {timedOut && (
            <div className="absolute inset-x-4 bottom-4 sm:left-auto sm:right-6 sm:bottom-6 z-20 max-w-md p-4 rounded-xl bg-stone-950/92 border border-amber-600/60 backdrop-blur-md shadow-2xl space-y-2.5">
              <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
                Kauliukų metimo puslapis ilgai kraunasi arba neleidžia įterpimo šiame lange.
              </p>
              <a
                href={DICE_ROLLER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-600/25 hover:bg-amber-600/40 border border-amber-400/70 text-[#fef08a] text-xs sm:text-sm font-display font-bold transition-colors"
              >
                <span>Atidaryti naujame lange</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          )}

          {loadPhase !== 'ready' && (
            <MagicLoadingScreen
              title="Lošėjas · Kauliukai"
              subtitle="Ridenami kauliukai…"
              isRevealing={loadPhase === 'revealing'}
              fastReveal
              transparentBackdrop
              className="z-20"
            />
          )}
        </div>
      </div>
    </div>
  );
};
