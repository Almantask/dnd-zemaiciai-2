import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ScrollText, X } from 'lucide-react';
import { TIMELINE_ERAS } from '../data/timelineData';
import { TimelineEntry, TimelineEra } from '../types';

export type TimelineTabId = 'all' | 'seniai' | 'tevu-laikais' | 'pastaraisiais-metais';

interface TimelineBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab?: TimelineTabId;
  onChangeTab?: (tab: TimelineTabId) => void;
}

interface TimelineTab {
  id: TimelineTabId;
  label: string;
  title: string;
}

export const TIMELINE_TABS: TimelineTab[] = [
  { id: 'all', label: 'Visa juosta', title: 'Visa Žemaitijos laiko juosta (1236–1398)' },
  { id: 'seniai', label: 'Seniai', title: 'Seniai (1236–1260)' },
  { id: 'tevu-laikais', label: 'Tėvų laikais', title: 'Tėvų laikais (1316–1392)' },
  {
    id: 'pastaraisiais-metais',
    label: 'Pastaraisiais metais',
    title: 'Pastaraisiais metais (1393–1398 ruduo)',
  },
];

/**
 * Renders inline `**bold**` segments in aged dark-sepia ink.
 */
const renderBoldText = (text: string) => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-[#1d1006]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
};

const OrnamentalDivider: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div
    className={`flex items-center justify-center select-none opacity-75 ${
      compact ? 'my-2' : 'my-3 sm:my-4'
    }`}
  >
    <div className="h-[1.5px] flex-1 max-w-[120px] bg-gradient-to-r from-transparent via-[#8f2d1e] to-[#7a2013]" />
    <div className="mx-2 flex items-center gap-1 text-[#7a2013]">
      <span className="w-1.5 h-1.5 rotate-45 bg-[#7a2013]" />
      <span className="text-[11px] leading-none">❖</span>
      <span className="w-1.5 h-1.5 rotate-45 bg-[#7a2013]" />
    </div>
    <div className="h-[1.5px] flex-1 max-w-[120px] bg-gradient-to-l from-transparent via-[#8f2d1e] to-[#7a2013]" />
  </div>
);

const TimelineEntryList: React.FC<{
  entries: TimelineEntry[];
  compact?: boolean;
}> = ({ entries, compact = false }) => (
  <ol
    className={`relative ml-2 border-l-[1.5px] border-[#8c6b42]/55 ${
      compact ? 'pl-3.5 space-y-1.5' : 'pl-4 space-y-2 sm:space-y-2.5'
    }`}
  >
    {entries.map((entry) => (
      <li key={entry.id} className="relative">
        {/* Hand-inked node on the vertical timeline rail */}
        <span
          aria-hidden="true"
          className={`absolute top-[6px] ${
            compact ? '-left-[19.5px]' : '-left-[21.5px]'
          } flex items-center justify-center`}
        >
          {entry.isKeyEvent ? (
            <span className="w-2.5 h-2.5 rotate-45 bg-[#7a2013] border border-[#f2e6cb] shadow-[0_0_0_1px_rgba(122,32,19,0.55)]" />
          ) : (
            <span className="w-2 h-2 rounded-full bg-[#6b4d2b] border border-[#efe4cc]" />
          )}
        </span>

        <p
          className={`font-serif text-[#26190e] ${
            compact
              ? 'text-[12.5px] sm:text-[13px] lg:text-[13.5px] leading-[1.4]'
              : 'text-[14px] sm:text-[14.5px] lg:text-[15.5px] leading-[1.48]'
          } ${
            entry.isKeyEvent
              ? 'bg-[#7a2013]/[0.055] -mx-1.5 px-1.5 py-0.5 rounded-sm border-l-2 border-[#7a2013]/45'
              : ''
          }`}
        >
          {entry.omitDash ? (
            <>
              <span className="font-semibold text-[#5c2c16]">{entry.date}</span>{' '}
              {renderBoldText(entry.text)}
            </>
          ) : (
            <>
              <span className="font-display font-bold text-[#6e1f14] tracking-wide text-[0.92em]">
                {entry.date}
              </span>
              <span className="text-[#785936] mx-1">—</span>
              {renderBoldText(entry.text)}
            </>
          )}
        </p>
      </li>
    ))}
  </ol>
);

const EraSectionHeader: React.FC<{
  title: string;
  periodRange?: string;
  continuation?: boolean;
  compact?: boolean;
}> = ({ title, periodRange, continuation = false, compact = false }) => (
  <div
    className={`flex flex-wrap items-baseline justify-between gap-2 border-b border-[#8c6f48]/45 ${
      compact ? 'pb-0.5 mb-2' : 'pb-1 mb-2.5'
    }`}
  >
    <h2
      className={`font-display font-bold text-[#3b1e0c] tracking-[0.08em] uppercase ${
        compact ? 'text-[13px] sm:text-sm' : 'text-base sm:text-lg'
      }`}
    >
      {title}
      {continuation && (
        <span className="ml-2 font-serif italic normal-case tracking-normal text-xs sm:text-sm font-normal text-[#6b4f31]">
          (tęsinys)
        </span>
      )}
    </h2>
    {periodRange && (
      <span className="font-serif italic text-xs text-[#6b4f31]">{periodRange}</span>
    )}
  </div>
);

/**
 * Bespoke sepia pen-and-ink etchings for the Timeline book's dedicated era spreads.
 */
const TimelineEraEtching: React.FC<{ era: TimelineEra }> = ({ era }) => {
  if (era.illustrationScene === 'battles') {
    return (
      <svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <defs>
          <radialGradient id="tlEtchBgBattles" cx="50%" cy="42%" r="68%">
            <stop offset="0%" stopColor="#f3e8d0" />
            <stop offset="65%" stopColor="#dfcca7" />
            <stop offset="100%" stopColor="#c5aa7c" />
          </radialGradient>
          <pattern
            id="tlHatchBattles"
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(30)"
          >
            <line x1="0" y1="0" x2="0" y2="7" stroke="#593a1b" strokeWidth="0.55" opacity="0.26" />
          </pattern>
        </defs>
        <rect width="600" height="800" fill="url(#tlEtchBgBattles)" />
        <rect width="600" height="800" fill="url(#tlHatchBattles)" />
        <g stroke="#472c12" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Radiant sun crest (Saulės mūšis) */}
          <circle cx="300" cy="205" r="78" fill="#d9c093" fillOpacity="0.45" strokeWidth="2.4" />
          <circle cx="300" cy="205" r="56" strokeWidth="1.4" strokeDasharray="5 4" />
          {Array.from({ length: 16 }).map((_, i) => {
            const rad = (i * 22.5 * Math.PI) / 180;
            const r1 = 84;
            const r2 = i % 2 === 0 ? 128 : 108;
            return (
              <line
                key={i}
                x1={300 + Math.cos(rad) * r1}
                y1={205 + Math.sin(rad) * r1}
                x2={300 + Math.cos(rad) * r2}
                y2={205 + Math.sin(rad) * r2}
                strokeWidth={i % 2 === 0 ? '2.4' : '1.4'}
              />
            );
          })}

          {/* Crossed spears behind Samogitian round shield */}
          <line x1="125" y1="620" x2="475" y2="255" strokeWidth="4.2" />
          <polygon points="485,244 452,256 472,276" fill="#5c3d1e" fillOpacity="0.7" strokeWidth="2" />
          <line x1="475" y1="620" x2="125" y2="255" strokeWidth="4.2" />
          <polygon points="115,244 148,256 128,276" fill="#5c3d1e" fillOpacity="0.7" strokeWidth="2" />

          {/* Round Baltic battle shield */}
          <circle cx="300" cy="445" r="138" fill="#c7ac7e" fillOpacity="0.88" strokeWidth="3.5" />
          <circle cx="300" cy="445" r="118" strokeWidth="1.6" strokeDasharray="7 4" />
          <circle cx="300" cy="445" r="40" fill="#8c6a3f" fillOpacity="0.75" strokeWidth="3" />
          <circle cx="300" cy="445" r="14" fill="#472c12" fillOpacity="0.65" />
          {/* Battle notches & oak branch below */}
          <path d="M 165 655 Q 300 605 435 655" strokeWidth="2.4" />
          <path d="M 190 675 Q 300 635 410 675" strokeWidth="1.4" strokeDasharray="6 4" />
          {/* Distant marsh reeds & fallen banner */}
          <path d="M 75 735 L 525 735" strokeWidth="2" />
          <path d="M 110 735 L 105 680 M 130 735 L 138 690 M 470 735 L 478 680 M 495 735 L 488 695" strokeWidth="1.6" />
        </g>
      </svg>
    );
  }

  // 'salynas': 1398 autumn — Teutonic ships on the Nemunas, fortress towers at Dubysa, sacred grove
  return (
    <svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <radialGradient id="tlEtchBgSalynas" cx="50%" cy="44%" r="68%">
          <stop offset="0%" stopColor="#f2e7ce" />
          <stop offset="65%" stopColor="#decba6" />
          <stop offset="100%" stopColor="#c4aa7c" />
        </radialGradient>
        <pattern
          id="tlHatchSalynas"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-28)"
        >
          <line x1="0" y1="0" x2="0" y2="7" stroke="#593a1b" strokeWidth="0.55" opacity="0.26" />
        </pattern>
      </defs>
      <rect width="600" height="800" fill="url(#tlEtchBgSalynas)" />
      <rect width="600" height="800" fill="url(#tlHatchSalynas)" />
      <g stroke="#452a10" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Storm clouds over the Nemunas valley */}
        <path
          d="M 55 120 Q 130 85 215 110 Q 280 75 365 105 Q 440 80 540 115"
          strokeWidth="2"
          opacity="0.65"
        />
        <path d="M 90 155 Q 190 130 285 150 M 355 145 Q 450 125 530 150" strokeWidth="1.4" opacity="0.5" />

        {/* Distant bank with rising stone/timber castle (Dubysenburg / Friedeburg) */}
        <path
          d="M 0 420 Q 140 355 280 390 T 600 370 L 600 465 L 0 465 Z"
          fill="#b39467"
          fillOpacity="0.45"
          strokeWidth="2.4"
        />
        {/* Fortress keep & scaffolding */}
        <g transform="translate(345, 225)">
          <rect x="20" y="65" width="115" height="90" fill="#8f6e44" fillOpacity="0.55" strokeWidth="2.6" />
          <rect x="42" y="20" width="54" height="135" fill="#7a5b35" fillOpacity="0.6" strokeWidth="2.6" />
          {/* Crenellations */}
          <path d="M 42 20 L 42 8 L 54 8 L 54 20 L 66 20 L 66 8 L 78 8 L 78 20 L 90 20 L 90 8 L 96 8 L 96 20" strokeWidth="2.2" />
          {/* Banner with Teutonic cross */}
          <line x1="69" y1="8" x2="69" y2="-45" strokeWidth="2.4" />
          <polygon points="69,-43 128,-32 128,-8 69,-16" fill="#efe4cc" strokeWidth="2" />
          <line x1="94" y1="-39" x2="94" y2="-13" strokeWidth="2.6" />
          <line x1="76" y1="-26" x2="122" y2="-21" strokeWidth="2.6" />
        </g>

        {/* Sacred oak grove on the left bank */}
        <g transform="translate(45, 240)">
          <path d="M 42 155 L 48 95 Q 15 80 25 45 Q 45 10 85 20 Q 125 15 135 55 Q 145 88 100 100 L 106 155" fill="#7d5d38" fillOpacity="0.45" strokeWidth="2.4" />
          <path d="M 145 162 L 152 115 Q 130 98 145 72 Q 170 48 202 68 Q 222 92 192 118 L 198 162" fill="#7d5d38" fillOpacity="0.38" strokeWidth="2" />
        </g>

        {/* Wide Nemunas River */}
        <rect x="0" y="465" width="600" height="335" fill="#cbb389" fillOpacity="0.45" />
        <path d="M 20 515 Q 180 495 340 520 T 580 510" strokeWidth="1.5" strokeDasharray="10 6" />
        <path d="M 40 675 Q 220 655 390 685 T 575 670" strokeWidth="1.5" strokeDasharray="12 6" />
        <path d="M 65 735 Q 250 720 440 745 T 565 735" strokeWidth="1.3" strokeDasharray="8 6" />

        {/* Teutonic river barge laden with lime, stone & soldiers */}
        <g transform="translate(110, 515)">
          {/* Hull */}
          <path
            d="M 15 70 L 325 70 L 290 128 L 55 128 Z"
            fill="#7a5832"
            fillOpacity="0.72"
            strokeWidth="3.2"
          />
          <line x1="35" y1="95" x2="305" y2="95" strokeWidth="1.8" />
          {/* Cargo barrels & cut stones */}
          <rect x="75" y="42" width="44" height="28" fill="#bfa376" strokeWidth="2" />
          <rect x="125" y="38" width="42" height="32" fill="#bfa376" strokeWidth="2" />
          <circle cx="242" cy="54" r="16" fill="#9c7b50" strokeWidth="2" />
          {/* Mast & square sail with black cross */}
          <line x1="185" y1="70" x2="185" y2="-115" strokeWidth="3.5" />
          <path
            d="M 110 -90 Q 185 -105 260 -90 Q 248 -35 256 22 Q 185 8 114 22 Q 124 -35 110 -90 Z"
            fill="#f2e7cf"
            fillOpacity="0.92"
            strokeWidth="2.6"
          />
          {/* Cross on sail */}
          <line x1="185" y1="-82" x2="185" y2="4" stroke="#361f0d" strokeWidth="7" />
          <line x1="142" y1="-39" x2="228" y2="-39" stroke="#361f0d" strokeWidth="7" />
          {/* Ripples under hull */}
          <path d="M 30 138 Q 175 152 315 138" strokeWidth="2" />
          <path d="M 65 152 Q 175 162 280 152" strokeWidth="1.4" strokeDasharray="8 5" />
        </g>
      </g>
    </svg>
  );
};

export const TimelineBookModal: React.FC<TimelineBookModalProps> = ({
  isOpen,
  onClose,
  activeTab: controlledTab,
  onChangeTab,
}) => {
  const [internalTabIndex, setInternalTabIndex] = useState(0);
  const [showIllustrationInfo, setShowIllustrationInfo] = useState(false);

  const controlledIndex = controlledTab
    ? Math.max(
        0,
        TIMELINE_TABS.findIndex((t) => t.id === controlledTab)
      )
    : -1;
  const activeTabIndex = controlledIndex >= 0 ? controlledIndex : internalTabIndex;

  const selectTabIndex = (nextIndexOrUpdater: number | ((prev: number) => number)) => {
    const nextIdx =
      typeof nextIndexOrUpdater === 'function'
        ? nextIndexOrUpdater(activeTabIndex)
        : nextIndexOrUpdater;
    const clamped = Math.max(0, Math.min(TIMELINE_TABS.length - 1, nextIdx));
    setShowIllustrationInfo(false);
    if (onChangeTab) {
      onChangeTab(TIMELINE_TABS[clamped].id);
    } else {
      setInternalTabIndex(clamped);
    }
  };

  // Reset illustration overlay whenever reopened or tab changes
  useEffect(() => {
    if (isOpen) {
      if (!controlledTab) {
        setInternalTabIndex(0);
      }
      setShowIllustrationInfo(false);
    }
  }, [isOpen, controlledTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        const nextIdx = Math.max(0, activeTabIndex - 1);
        if (nextIdx !== activeTabIndex) selectTabIndex(nextIdx);
      } else if (e.key === 'ArrowRight') {
        const nextIdx = Math.min(TIMELINE_TABS.length - 1, activeTabIndex + 1);
        if (nextIdx !== activeTabIndex) selectTabIndex(nextIdx);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, activeTabIndex, onChangeTab]);

  if (!isOpen) return null;

  const activeTab = TIMELINE_TABS[activeTabIndex];
  const seniaiEra = TIMELINE_ERAS[0];
  const tevuEra = TIMELINE_ERAS[1];
  const pastaraisiaisEra = TIMELINE_ERAS[2];

  // Split "Tėvų laikais" naturally across left/right pages
  // For full spread ("Visa juosta"): 8 entries on left (1316–1386), 4 on right (1387–1392) to balance with Seniai & Pastaraisiais metais
  const tevuFullLeft = tevuEra.entries.slice(0, 8);
  const tevuFullRight = tevuEra.entries.slice(8);
  // For dedicated "Tėvų laikais" spread: 7 entries left (1316–1384), 5 entries right (1385–1392)
  const tevuFirstHalf = tevuEra.entries.slice(0, 7);
  const tevuSecondHalf = tevuEra.entries.slice(7);

  const selectedSingleEra =
    activeTab.id === 'seniai'
      ? seniaiEra
      : activeTab.id === 'pastaraisiais-metais'
      ? pastaraisiaisEra
      : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050404]/95 backdrop-blur-md px-2 sm:px-5 py-2 sm:py-3.5 select-none overflow-hidden"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Laiko juosta"
    >
      {/* Subtle atmospheric glow at screen edges */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 96% 28%, rgba(45, 138, 110, 0.2) 0%, transparent 28%), radial-gradient(circle at 94% 68%, rgba(168, 92, 38, 0.2) 0%, transparent 30%), radial-gradient(circle at 6% 22%, rgba(98, 68, 36, 0.16) 0%, transparent 26%)',
        }}
      />

      {/* Outer full-screen tome wrapper */}
      <div
        className="relative w-full h-full max-w-[1780px] max-h-[94dvh] sm:max-h-[95vh] px-1.5 sm:px-10 md:px-12 pt-9 sm:pt-8 pb-2 sm:pb-5 flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* LEFT METAL CLASP (Previous tab) */}
        <button
          type="button"
          onClick={() => selectTabIndex((prev) => Math.max(0, prev - 1))}
          disabled={activeTabIndex === 0}
          title={activeTabIndex > 0 ? 'Ankstesnis skyrius (←)' : 'Pirmasis skyrius'}
          className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-30 items-center group disabled:opacity-75 cursor-pointer disabled:cursor-default focus:outline-none"
        >
          <svg
            width="64"
            height="96"
            viewBox="0 0 64 96"
            className="drop-shadow-[0_8px_14px_rgba(0,0,0,0.95)] transition-transform group-hover:not(:disabled):-translate-x-0.5"
          >
            <defs>
              <linearGradient id="tlClaspMetalL" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#57524a" />
                <stop offset="45%" stopColor="#38342d" />
                <stop offset="100%" stopColor="#1e1b17" />
              </linearGradient>
              <linearGradient id="tlClaspBrassL" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6e5d3b" />
                <stop offset="50%" stopColor="#4a3e27" />
                <stop offset="100%" stopColor="#292114" />
              </linearGradient>
            </defs>
            <path
              d="M 38 22 L 8 33 C 2 36 2 60 8 63 L 38 74 Z"
              fill="url(#tlClaspMetalL)"
              stroke="#696256"
              strokeWidth="1.5"
            />
            <path
              d="M 30 33 L 13 40 C 10 42 10 54 13 56 L 30 63 Z"
              fill="#0b0908"
              stroke="#453f37"
              strokeWidth="1.2"
            />
            <rect
              x="10"
              y="45"
              width="22"
              height="6"
              rx="2"
              fill="url(#tlClaspBrassL)"
              stroke="#7d6b47"
              strokeWidth="0.8"
            />
            <rect
              x="35"
              y="14"
              width="11"
              height="68"
              rx="4"
              fill="url(#tlClaspBrassL)"
              stroke="#82704a"
              strokeWidth="1.2"
            />
            <path
              d="M 44 6 L 64 2 L 64 94 L 44 90 Z"
              fill="url(#tlClaspBrassL)"
              stroke="#6e5d3b"
              strokeWidth="1.4"
            />
            <circle cx="54" cy="18" r="3" fill="#8f7b53" stroke="#241d11" strokeWidth="1" />
            <circle cx="54" cy="48" r="3.5" fill="#8f7b53" stroke="#241d11" strokeWidth="1" />
            <circle cx="54" cy="78" r="3" fill="#8f7b53" stroke="#241d11" strokeWidth="1" />
          </svg>
        </button>

        {/* RIGHT METAL CLASP (Next tab) */}
        <button
          type="button"
          onClick={() =>
            selectTabIndex((prev) => Math.min(TIMELINE_TABS.length - 1, prev + 1))
          }
          disabled={activeTabIndex === TIMELINE_TABS.length - 1}
          title={
            activeTabIndex < TIMELINE_TABS.length - 1
              ? 'Kitas skyrius (→)'
              : 'Paskutinis skyrius'
          }
          className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-30 items-center group disabled:opacity-75 cursor-pointer disabled:cursor-default focus:outline-none"
        >
          <svg
            width="64"
            height="96"
            viewBox="0 0 64 96"
            className="drop-shadow-[0_8px_14px_rgba(0,0,0,0.95)] transition-transform group-hover:not(:disabled):translate-x-0.5"
          >
            <defs>
              <linearGradient id="tlClaspMetalR" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#57524a" />
                <stop offset="45%" stopColor="#38342d" />
                <stop offset="100%" stopColor="#1e1b17" />
              </linearGradient>
              <linearGradient id="tlClaspBrassR" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6e5d3b" />
                <stop offset="50%" stopColor="#4a3e27" />
                <stop offset="100%" stopColor="#292114" />
              </linearGradient>
            </defs>
            <path
              d="M 0 2 L 20 6 L 20 90 L 0 94 Z"
              fill="url(#tlClaspBrassR)"
              stroke="#6e5d3b"
              strokeWidth="1.4"
            />
            <rect
              x="18"
              y="14"
              width="11"
              height="68"
              rx="4"
              fill="url(#tlClaspBrassR)"
              stroke="#82704a"
              strokeWidth="1.2"
            />
            <path
              d="M 29 28 L 58 34 C 62 36 62 60 58 62 L 29 68 Z"
              fill="url(#tlClaspMetalR)"
              stroke="#696256"
              strokeWidth="1.5"
            />
            <rect
              x="32"
              y="42"
              width="24"
              height="12"
              rx="2"
              fill="#29241e"
              stroke="#575046"
              strokeWidth="1"
            />
            <circle cx="10" cy="18" r="3" fill="#8f7b53" stroke="#241d11" strokeWidth="1" />
            <circle cx="10" cy="48" r="3.5" fill="#8f7b53" stroke="#241d11" strokeWidth="1" />
            <circle cx="10" cy="78" r="3" fill="#8f7b53" stroke="#241d11" strokeWidth="1" />
          </svg>
        </button>

        {/* HEAVY LEATHER & BRASS TOME COVER (Slightly deeper olive-umber leather to distinguish from Chronicle) */}
        <div
          className="relative w-full h-full rounded-[14px] p-3 sm:p-4 md:p-[18px] flex flex-col shadow-[0_30px_90px_rgba(0,0,0,0.98),0_0_40px_rgba(0,0,0,0.9)]"
          style={{
            background:
              'linear-gradient(180deg, #24261a 0%, #1a1b12 45%, #13140d 100%)',
            border: '3px solid #4d452c',
            boxShadow:
              'inset 0 2px 4px rgba(255,235,190,0.16), inset 0 -4px 10px rgba(0,0,0,0.85), 0 30px 80px rgba(0,0,0,0.95)',
          }}
        >
          {/* Recessed Tooled Leather Inner Border Groove */}
          <div
            className="pointer-events-none absolute inset-[7px] rounded-[10px] border-2 border-[#120e09]"
            style={{
              boxShadow:
                'inset 0 0 0 1px rgba(120,108,64,0.28), 0 0 0 1px rgba(120,108,64,0.22)',
            }}
          />

          {/* Top & Bottom Central Spine Hardware Caps */}
          <div className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 z-30 w-20 sm:w-28 h-5 rounded-t-md bg-gradient-to-b from-[#453a27] via-[#2b2317] to-[#1a150e] border-2 border-[#635338] shadow-lg flex items-center justify-around px-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8c7751]" />
            <span className="w-8 h-1 rounded bg-[#120e09]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#8c7751]" />
          </div>
          <div className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 z-20 w-20 sm:w-28 h-5 rounded-b-md bg-gradient-to-t from-[#453a27] via-[#2b2317] to-[#1a150e] border-2 border-[#635338] shadow-lg flex items-center justify-around px-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8c7751]" />
            <span className="w-8 h-1 rounded bg-[#120e09]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#8c7751]" />
          </div>

          {/* FOUR ORNATE BRASS CORNER BOSSES */}
          {[
            'top-0 left-0 rotate-0',
            'top-0 right-0 rotate-90',
            'bottom-0 right-0 rotate-180',
            'bottom-0 left-0 -rotate-90',
          ].map((posClass, idx) => (
            <svg
              key={idx}
              viewBox="0 0 90 90"
              className={`hidden sm:block pointer-events-none absolute ${posClass} w-14 h-14 sm:w-20 sm:h-20 z-30 drop-shadow-[0_3px_6px_rgba(0,0,0,0.85)]`}
            >
              <defs>
                <linearGradient id={`tlCornerBrass${idx}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#7a6845" />
                  <stop offset="45%" stopColor="#52442c" />
                  <stop offset="100%" stopColor="#2e2517" />
                </linearGradient>
              </defs>
              <path
                d="M 2 2 L 86 2 L 72 18 L 46 18 L 18 46 L 18 72 L 2 86 Z"
                fill={`url(#tlCornerBrass${idx})`}
                stroke="#8f7a52"
                strokeWidth="1.5"
              />
              <polygon
                points="8,8 52,8 8,52"
                fill="#261f14"
                stroke="#756341"
                strokeWidth="1.2"
              />
              <circle
                cx="22"
                cy="22"
                r="11"
                fill={`url(#tlCornerBrass${idx})`}
                stroke="#9c865c"
                strokeWidth="1.3"
              />
              <circle cx="22" cy="22" r="5" fill="#8f7a52" stroke="#241c10" strokeWidth="1" />
              <circle cx="62" cy="10" r="2.8" fill="#9c865c" stroke="#1f180e" strokeWidth="0.9" />
              <circle cx="10" cy="62" r="2.8" fill="#9c865c" stroke="#1f180e" strokeWidth="0.9" />
              <circle cx="38" cy="10" r="2.2" fill="#8c764e" />
              <circle cx="10" cy="38" r="2.2" fill="#8c764e" />
            </svg>
          ))}

          {/* 3D STACKED PARCHMENT PAGE BLOCK */}
          <div
            className="relative flex-1 w-full h-full rounded-[6px] p-[6px] sm:p-[10px] md:p-[14px] flex min-h-0"
            style={{
              background:
                'linear-gradient(90deg, #6e5534 0%, #c9b289 1.2%, #9e8258 2.4%, #e6d8bc 4%, #dfd0b2 96%, #9e8258 97.6%, #c9b289 98.8%, #6e5534 100%)',
              boxShadow:
                '0 10px 28px rgba(0,0,0,0.9), inset 0 0 12px rgba(43,26,10,0.65)',
            }}
          >
            {/* Left & Right Stacked Page Striations */}
            <div
              className="hidden sm:block pointer-events-none absolute inset-y-2 left-1 w-3 md:w-4 rounded-l z-10"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, #594327 0px, #dfd0b4 1.5px, #8c6e46 3px)',
                boxShadow: 'inset 0 0 6px rgba(0,0,0,0.6)',
              }}
            />
            <div
              className="hidden sm:block pointer-events-none absolute inset-y-2 right-1 w-3 md:w-4 rounded-r z-10"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, #8c6e46 0px, #dfd0b4 1.5px, #594327 3px)',
                boxShadow: 'inset 0 0 6px rgba(0,0,0,0.6)',
              }}
            />
            <div
              className="pointer-events-none absolute bottom-0.5 inset-x-3 h-2.5 z-10"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(180deg, #6e5432 0px, #dfd0b4 1.2px, #47351e 2.6px)',
              }}
            />

            {/* TOP EDGE PARCHMENT INDEX TABS */}
            <div className="absolute -top-8 sm:-top-8 left-1.5 right-11 sm:left-24 sm:right-auto z-30 flex items-end gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
              {TIMELINE_TABS.map((tab, idx) => {
                const isActive = idx === activeTabIndex;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      selectTabIndex(idx);
                    }}
                    title={tab.title}
                    className={`group relative flex items-end transition-all duration-200 focus:outline-none ${
                      isActive
                        ? '-translate-y-1 sm:-translate-y-1.5 z-10'
                        : 'hover:-translate-y-0.5 opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-t-[5px] border border-b-0 shadow-[0_-3px_8px_rgba(0,0,0,0.6)] flex items-center justify-center gap-1.5 ${
                        isActive
                          ? 'bg-gradient-to-b from-[#f2e6cb] via-[#e5d5b7] to-[#d4be96] border-[#785c38] text-[#2b1a0c] font-bold shadow-[0_-4px_12px_rgba(0,0,0,0.75)]'
                          : 'bg-gradient-to-b from-[#c5b597] via-[#b3a282] to-[#9e8d6e] border-[#5c462a] text-[#3d2914]'
                      }`}
                    >
                      <span className="font-display text-[11px] sm:text-xs font-bold tracking-wider uppercase whitespace-nowrap">
                        {tab.label}
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* Forest-Emerald Woven Ribbon Bookmark at the Top */}
              <div
                title="Laiko juostos žymė"
                className="w-5 sm:w-6 h-8 sm:h-9 rounded-t-[3px] bg-gradient-to-b from-[#1a3b28] via-[#235238] to-[#153020] border border-b-0 border-[#7d6b42] shadow-[0_-3px_8px_rgba(0,0,0,0.7)] flex items-center justify-center shrink-0"
              >
                <div className="w-[1px] h-full bg-[#a88f59]/50" />
              </div>
            </div>

            {/* Mobile Top-Right Close Button */}
            <button
              type="button"
              onClick={onClose}
              title="Užversti knygą (Esc)"
              aria-label="Užversti knygą"
              className="sm:hidden absolute -top-8 right-1 z-30 w-8 h-8 rounded-t-md bg-gradient-to-b from-[#6e2246] to-[#3b1024] border border-b-0 border-[#876b48] text-[#ebd5b3] flex items-center justify-center shadow-lg"
            >
              <X className="w-4 h-4" />
            </button>

            {/* RIGHT EDGE BURGUNDY RIBBON TAB (Close Book) */}
            <button
              type="button"
              onClick={onClose}
              title="Užversti knygą (Esc)"
              className="hidden sm:block absolute -right-2 sm:-right-3.5 top-[20%] z-30 group focus:outline-none"
            >
              <div className="w-5 sm:w-6 h-16 sm:h-20 rounded-r-[4px] bg-gradient-to-b from-[#6e2246] via-[#541935] to-[#3b1024] border border-l-0 border-[#876b48] shadow-[0_6px_14px_rgba(0,0,0,0.85)] flex flex-col items-center justify-center gap-1 group-hover:translate-x-0.5 transition-transform">
                <X className="w-3.5 h-3.5 text-[#ebd5b3] opacity-90 group-hover:scale-110 transition-transform" />
                <span
                  className="font-display text-[9px] text-[#ebd5b3]/90 tracking-widest uppercase font-bold"
                  style={{ writingMode: 'vertical-rl' }}
                >
                  Užversti
                </span>
              </div>
            </button>

            {/* BOTTOM HANGING RIBBONS (Anchored below the page block so they never obscure text) */}
            <div
              className="hidden sm:block pointer-events-none absolute -bottom-7 left-[53%] z-30 w-6 sm:w-7 h-7 sm:h-8 bg-gradient-to-b from-[#1e4a31] via-[#275e3e] to-[#173a26] shadow-[0_6px_12px_rgba(0,0,0,0.85)] rotate-[3deg]"
              style={{
                clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 72%, 0% 100%)',
              }}
            />
            <div className="hidden sm:flex pointer-events-none absolute -bottom-8 left-[60%] z-30 w-8 sm:w-10 h-9 sm:h-10 bg-gradient-to-b from-[#241f15] via-[#362f20] to-[#211c13] border-x-2 border-[#635438] shadow-[0_8px_16px_rgba(0,0,0,0.95)] rotate-[2deg] items-end justify-center pb-1.5">
              <div className="w-3.5 h-3.5 rotate-45 border border-[#8c7853] bg-[#453b27] flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#9e8860]" />
              </div>
            </div>

            {/* OPEN TWO-PAGE PARCHMENT SPREAD */}
            <div className="relative w-full h-full flex flex-col md:grid md:grid-cols-2 rounded-[3px] overflow-hidden bg-[#e6dac2] text-[#281b10] shadow-inner select-text">
              {/* Deep Center Spine Crease & Binding Shadow */}
              <div
                className="hidden md:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-16 lg:w-20 z-20"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(60,38,16,0) 0%, rgba(58,36,14,0.16) 28%, rgba(36,20,6,0.48) 47%, rgba(15,7,2,0.82) 50%, rgba(36,20,6,0.45) 53%, rgba(58,36,14,0.15) 72%, rgba(60,38,16,0) 100%)',
                }}
              />

              {/* ============================================================= */}
              {/* MODE A: FULL TIMELINE SPREAD ("Visa juosta")                  */}
              {/* ============================================================= */}
              {activeTab.id === 'all' && (
                <>
                  {/* LEFT PAGE (Desktop: Seniai + Tėvų laikais 1316–1386; Mobile: All 3 eras seamlessly) */}
                  <div
                    className="relative flex-1 min-h-0 md:h-full flex flex-col px-4 sm:px-7 md:px-8 lg:px-10 pt-4 sm:pt-5 pb-3 sm:pb-4 overflow-hidden"
                    style={{
                      background:
                        'radial-gradient(circle at 52% 46%, #ece2cd 0%, #e2d3b5 62%, #cfb991 100%)',
                      boxShadow:
                        'inset 18px 0 32px -12px rgba(74, 48, 20, 0.42), inset 0 16px 28px -12px rgba(74, 48, 20, 0.35), inset 0 -22px 32px -12px rgba(74, 48, 20, 0.45)',
                    }}
                  >
                    <div className="relative z-10 flex-1 min-h-0 overflow-y-auto parchment-scroll pr-1.5 sm:pr-2.5 space-y-3">
                      {/* Book Title Rubric */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#7a2013]/35 pb-1.5">
                        <div className="flex items-center gap-2">
                          <ScrollText className="w-4 h-4 text-[#7a2013] shrink-0" />
                          <span className="font-display text-xs sm:text-sm uppercase tracking-[0.16em] text-[#6e3b1e] font-bold">
                            Laiko juosta
                          </span>
                        </div>
                        <span className="font-serif italic text-xs text-[#6b5033]">
                          Žemaitijos ir LDK įvykiai • 1236–1398
                        </span>
                      </div>

                      {/* Era 1: Seniai */}
                      <section>
                        <EraSectionHeader
                          title={seniaiEra.title}
                          periodRange={seniaiEra.periodRange}
                          compact
                        />
                        <TimelineEntryList entries={seniaiEra.entries} compact />
                      </section>

                      <OrnamentalDivider compact />

                      {/* Era 2 (First part on desktop, full on mobile) */}
                      <section className="hidden md:block pb-1">
                        <EraSectionHeader
                          title={tevuEra.title}
                          periodRange="1316–1386"
                          compact
                        />
                        <TimelineEntryList entries={tevuFullLeft} compact />
                      </section>

                      {/* Mobile continuous flow: Full Tėvų laikais + Pastaraisiais metais */}
                      <section className="md:hidden">
                        <EraSectionHeader
                          title={tevuEra.title}
                          periodRange={tevuEra.periodRange}
                          compact
                        />
                        <TimelineEntryList entries={tevuEra.entries} compact />
                      </section>

                      <div className="md:hidden">
                        <OrnamentalDivider compact />
                      </div>

                      <section className="md:hidden pb-2">
                        <EraSectionHeader
                          title={pastaraisiaisEra.title}
                          periodRange={pastaraisiaisEra.periodRange}
                          compact
                        />
                        <TimelineEntryList entries={pastaraisiaisEra.entries} compact />
                      </section>
                    </div>

                    {/* Pinned Left Page Footer */}
                    <div className="relative z-10 shrink-0 mt-2.5 pt-2 border-t border-[#8c6f48]/30 flex items-center justify-between text-xs text-[#63482b] font-display">
                      <span className="tracking-wider uppercase text-[11px]">
                        Laiko juosta • I dalis
                      </span>
                      <button
                        type="button"
                        onClick={() => selectTabIndex(1)}
                        className="flex items-center gap-1 font-bold hover:text-[#2b1a0c] transition-colors"
                      >
                        Skyrius: Seniai
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* RIGHT PAGE (Desktop: Tėvų laikais cont. 1387–1392 + Pastaraisiais metais) */}
                  <div
                    className="hidden md:flex relative flex-1 min-h-0 h-full flex-col px-7 md:px-8 lg:px-10 pt-5 pb-4 overflow-hidden"
                    style={{
                      background:
                        'radial-gradient(circle at 48% 48%, #ece2cd 0%, #e0d1b2 64%, #cbb489 100%)',
                      boxShadow:
                        'inset -18px 0 32px -12px rgba(74, 48, 20, 0.42), inset 0 16px 28px -12px rgba(74, 48, 20, 0.35), inset 0 -22px 32px -12px rgba(74, 48, 20, 0.45)',
                    }}
                  >
                    <div className="relative z-10 flex-1 min-h-0 overflow-y-auto parchment-scroll pr-2.5 space-y-3">
                      {/* Continuation of Tėvų laikais */}
                      <section>
                        <EraSectionHeader
                          title={tevuEra.title}
                          periodRange="1387–1392"
                          continuation
                          compact
                        />
                        <TimelineEntryList entries={tevuFullRight} compact />
                      </section>

                      <OrnamentalDivider compact />

                      {/* Era 3: Pastaraisiais metais */}
                      <section className="pb-1">
                        <EraSectionHeader
                          title={pastaraisiaisEra.title}
                          periodRange={pastaraisiaisEra.periodRange}
                          compact
                        />
                        <TimelineEntryList entries={pastaraisiaisEra.entries} compact />
                      </section>
                    </div>

                    {/* Pinned Right Page Footer */}
                    <div className="relative z-10 shrink-0 mt-2.5 pt-2 border-t border-[#8c6f48]/30 flex items-center justify-between text-xs text-[#63482b] font-display">
                      <span className="tracking-wider uppercase text-[11px]">
                        Iki 1398 m. rudens
                      </span>
                      <span className="px-2 py-0.5 bg-[#e6d6b5] border border-[#7a5d36] text-[11px] font-bold text-[#4a3219]">
                        MCCXXXVI–MCCCXCVIII
                      </span>
                    </div>
                  </div>
                </>
              )}

              {/* ============================================================= */}
              {/* MODE B: "Tėvų laikais" DEDICATED TWO-PAGE TEXT SPREAD         */}
              {/* ============================================================= */}
              {activeTab.id === 'tevu-laikais' && (
                <>
                  <div
                    className="relative flex-1 min-h-0 md:h-full flex flex-col px-4 sm:px-8 md:px-9 lg:px-11 pt-4 sm:pt-6 pb-3 sm:pb-4 overflow-hidden"
                    style={{
                      background:
                        'radial-gradient(circle at 52% 46%, #ece2cd 0%, #e2d3b5 62%, #cfb991 100%)',
                      boxShadow:
                        'inset 18px 0 32px -12px rgba(74, 48, 20, 0.42), inset 0 16px 28px -12px rgba(74, 48, 20, 0.35), inset 0 -22px 32px -12px rgba(74, 48, 20, 0.45)',
                    }}
                  >
                    <div className="relative z-10 flex-1 min-h-0 overflow-y-auto parchment-scroll pr-1.5 sm:pr-2.5">
                      <EraSectionHeader
                        title={tevuEra.title}
                        periodRange={tevuEra.periodRange}
                      />
                      <p className="font-serif italic text-xs sm:text-sm text-[#6b4f31] mb-3">
                        {tevuEra.subtitle}
                      </p>

                      {/* Desktop: first half; Mobile: all entries */}
                      <div className="hidden md:block pb-1">
                        <TimelineEntryList entries={tevuFirstHalf} />
                      </div>
                      <div className="md:hidden pb-2">
                        <TimelineEntryList entries={tevuEra.entries} />
                      </div>
                    </div>

                    <div className="relative z-10 shrink-0 mt-2.5 pt-2 border-t border-[#8c6f48]/30 flex items-center justify-between text-xs text-[#63482b] font-display">
                      <button
                        type="button"
                        onClick={() => selectTabIndex(1)}
                        className="flex items-center gap-1 font-bold hover:text-[#2b1a0c] transition-colors"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        Seniai
                      </button>
                      <span className="tracking-wider uppercase text-[11px]">
                        {tevuEra.romanPlate}
                      </span>
                      <button
                        type="button"
                        onClick={() => selectTabIndex(3)}
                        className="flex items-center gap-1 font-bold hover:text-[#2b1a0c] transition-colors"
                      >
                        Pastaraisiais metais
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div
                    className="hidden md:flex relative flex-1 min-h-0 h-full flex-col px-8 md:px-9 lg:px-11 pt-6 pb-4 overflow-hidden"
                    style={{
                      background:
                        'radial-gradient(circle at 48% 48%, #ece2cd 0%, #e0d1b2 64%, #cbb489 100%)',
                      boxShadow:
                        'inset -18px 0 32px -12px rgba(74, 48, 20, 0.42), inset 0 16px 28px -12px rgba(74, 48, 20, 0.35), inset 0 -22px 32px -12px rgba(74, 48, 20, 0.45)',
                    }}
                  >
                    <div className="relative z-10 flex-1 min-h-0 overflow-y-auto parchment-scroll pr-2.5">
                      <EraSectionHeader
                        title={tevuEra.title}
                        periodRange="1385–1392"
                        continuation
                      />
                      <TimelineEntryList entries={tevuSecondHalf} />
                      <OrnamentalDivider compact />
                    </div>

                    <div className="relative z-10 shrink-0 mt-2.5 pt-2 border-t border-[#8c6f48]/30 flex items-center justify-between text-xs text-[#63482b] font-display">
                      <span className="tracking-wider uppercase text-[11px]">
                        Laiko juosta • {tevuEra.title}
                      </span>
                      <span className="px-2 py-0.5 bg-[#e6d6b5] border border-[#7a5d36] text-[11px] font-bold text-[#4a3219]">
                        {tevuEra.romanPlate}
                      </span>
                    </div>
                  </div>
                </>
              )}

              {/* ============================================================= */}
              {/* MODE C: SINGLE ERA + SEPIA ETCHING ("Seniai" / "Pastaraisiais") */}
              {/* ============================================================= */}
              {selectedSingleEra && (
                <>
                  <div
                    className="relative flex-1 min-h-0 md:h-full flex flex-col px-4 sm:px-8 md:px-9 lg:px-11 pt-4 sm:pt-6 pb-3 sm:pb-4 overflow-hidden"
                    style={{
                      background:
                        'radial-gradient(circle at 52% 46%, #ece2cd 0%, #e2d3b5 62%, #cfb991 100%)',
                      boxShadow:
                        'inset 18px 0 32px -12px rgba(74, 48, 20, 0.42), inset 0 16px 28px -12px rgba(74, 48, 20, 0.35), inset 0 -22px 32px -12px rgba(74, 48, 20, 0.45)',
                    }}
                  >
                    <div className="relative z-10 flex-1 min-h-0 overflow-y-auto parchment-scroll pr-1.5 sm:pr-2.5">
                      <EraSectionHeader
                        title={selectedSingleEra.title}
                        periodRange={selectedSingleEra.periodRange}
                      />
                      <p className="font-serif italic text-xs sm:text-sm text-[#6b4f31] mb-3">
                        {selectedSingleEra.subtitle}
                      </p>
                      <TimelineEntryList entries={selectedSingleEra.entries} />
                      <OrnamentalDivider compact />
                    </div>

                    <div className="relative z-10 shrink-0 mt-2.5 pt-2 border-t border-[#8c6f48]/30 flex items-center justify-between text-xs text-[#63482b] font-display">
                      <button
                        type="button"
                        onClick={() => selectTabIndex((prev) => Math.max(0, prev - 1))}
                        disabled={activeTabIndex === 0}
                        className="flex items-center gap-1 font-bold hover:text-[#2b1a0c] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        {activeTabIndex > 0 ? TIMELINE_TABS[activeTabIndex - 1].label : 'Pradžia'}
                      </button>

                      <span className="tracking-wider uppercase text-[11px]">
                        {selectedSingleEra.romanPlate}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          selectTabIndex((prev) =>
                            Math.min(TIMELINE_TABS.length - 1, prev + 1)
                          )
                        }
                        disabled={activeTabIndex === TIMELINE_TABS.length - 1}
                        className="flex items-center gap-1 font-bold hover:text-[#2b1a0c] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                      >
                        {activeTabIndex < TIMELINE_TABS.length - 1
                          ? TIMELINE_TABS[activeTabIndex + 1].label
                          : 'Pabaiga'}
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* RIGHT PAGE: FRAMED SEPIA ETCHING */}
                  <div
                    className="hidden md:flex relative flex-1 min-h-0 h-full flex-col justify-between p-8 md:p-9 lg:p-11 overflow-hidden"
                    style={{
                      background:
                        'radial-gradient(circle at 48% 48%, #ece2cd 0%, #e0d1b2 64%, #cbb489 100%)',
                      boxShadow:
                        'inset -18px 0 32px -12px rgba(74, 48, 20, 0.42), inset 0 16px 28px -12px rgba(74, 48, 20, 0.35), inset 0 -22px 32px -12px rgba(74, 48, 20, 0.45)',
                    }}
                  >
                    <div className="relative w-full h-full border-[2px] border-[#876b46] p-[5px] sm:p-[7px] shadow-[inset_0_0_18px_rgba(74,48,20,0.28)] flex flex-col">
                      <span className="pointer-events-none absolute -top-1.5 -left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#6e5332]" />
                      <span className="pointer-events-none absolute -top-1.5 -right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#6e5332]" />
                      <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#6e5332]" />
                      <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#6e5332]" />

                      <div
                        onClick={() => setShowIllustrationInfo((prev) => !prev)}
                        title="Paspauskite iliustracijos pastabai peržiūrėti"
                        className="relative w-full h-full border border-[#9c815b] overflow-hidden cursor-pointer group"
                      >
                        <TimelineEraEtching era={selectedSingleEra} />

                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            boxShadow:
                              'inset 0 0 36px rgba(92, 62, 30, 0.45), inset 0 0 8px rgba(74, 46, 20, 0.4)',
                          }}
                        />

                        <div
                          className={`absolute inset-x-3 bottom-3 z-20 p-3 rounded bg-[#efe4cc]/95 border border-[#7d603a] text-[#2b1c0e] shadow-md transition-opacity duration-200 ${
                            showIllustrationInfo
                              ? 'opacity-100'
                              : 'opacity-0 group-hover:opacity-95'
                          }`}
                        >
                          <div className="font-display text-xs sm:text-sm font-bold text-[#3b220c]">
                            {selectedSingleEra.illustrationTitle}
                          </div>
                          <p className="text-xs text-[#4a2e14] mt-0.5">
                            {selectedSingleEra.illustrationCaption}
                          </p>
                        </div>
                      </div>

                      <div className="pointer-events-none absolute -bottom-2.5 -right-2.5 z-30 p-1.5">
                        <div
                          className="absolute -inset-2 rounded-full opacity-75 blur-[3px]"
                          style={{
                            background:
                              'radial-gradient(circle, rgba(166,126,62,0.75) 0%, transparent 72%)',
                          }}
                        />
                        <div className="relative px-2 py-0.5 bg-[#e6d6b5] border-2 border-[#7a5d36] shadow-[0_2px_6px_rgba(43,26,10,0.45)]">
                          <span className="font-display text-[11px] sm:text-xs font-bold tracking-tight text-[#4a3219]">
                            {selectedSingleEra.romanPlate}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
