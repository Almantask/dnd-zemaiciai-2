import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Compass, Eye, Shield, Sparkles } from 'lucide-react';
import { RidingRuleTopic, SaddlerItem, StableHorse } from '../types';
import {
  RIDING_RULE_TOPICS,
  SADDLER_ITEMS,
  STABLE_HORSES,
  STABLE_RENTAL_TERMS,
  STABLE_SADDLER,
} from '../data/stableData';
import { AmbientEffects } from './AmbientEffects';
import { PanoramicScene } from './PanoramicScene';
import { ExitZone } from './ExitZone';
import { ShieldDialogFrame, ShieldOption } from './DialoguePrototypes';
import { NpcAdvisorPanel } from './NpcAdvisorPanel';
import { getStableAdvice } from '../data/stableAdvisorData';
import {
  buildHash,
  findBySlugOrId,
  getItemSlug,
  isModifiedClick,
  normalizeSegment,
} from '../utils/routing';
import type { SubPathNavigateOptions } from '../App';

type StableMenuState =
  | 'root'
  | 'horses'
  | 'tack'
  | 'barding'
  | 'all_gear'
  | 'rules'
  | 'patarejas';
type HorseTransactionMode = 'buy' | 'rent';

const STABLE_MENU_TO_SLUG: Record<Exclude<StableMenuState, 'root'>, string> = {
  horses: 'zirgai',
  tack: 'balnai',
  barding: 'zirgu-sarvai',
  all_gear: 'visa-iranga',
  rules: 'taisykles',
  patarejas: 'patarejas',
};

const STABLE_SLUG_TO_MENU: Record<string, StableMenuState> = {
  zirgai: 'horses',
  horses: 'horses',
  balnai: 'tack',
  pakinktai: 'tack',
  tack: 'tack',
  'zirgu-sarvai': 'barding',
  sarvai: 'barding',
  barding: 'barding',
  'visa-iranga': 'all_gear',
  visos: 'all_gear',
  all_gear: 'all_gear',
  'all-gear': 'all_gear',
  taisykles: 'rules',
  rules: 'rules',
  patarejas: 'patarejas',
};

interface StableViewProps {
  onExit: () => void;
  isGlobalMenuOpen?: boolean;
  subPath?: string[];
  onNavigateSubPath?: (segments: string[], options?: SubPathNavigateOptions) => void;
}

export const StableView: React.FC<StableViewProps> = ({
  onExit,
  isGlobalMenuOpen = false,
  subPath = [],
  onNavigateSubPath,
}) => {
  const [lastListMenu, setLastListMenu] = useState<StableMenuState>('root');
  const [hoveredOption, setHoveredOption] = useState<string | null>('horses');
  const [showHotspotHints, setShowHotspotHints] = useState(true);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  const routeState = useMemo(() => {
    const first = subPath[0] ? normalizeSegment(subPath[0]) : '';
    const second = subPath[1];
    const third = subPath[2];

    if (!first) {
      return {
        dialogOpen: false,
        menu: 'root' as StableMenuState,
        horseMode: 'buy' as HorseTransactionMode,
        selectedHorse: null as StableHorse | null,
        selectedItem: null as SaddlerItem | null,
        selectedRule: RIDING_RULE_TOPICS[0],
      };
    }

    if (first === 'balninkas' || first === 'rimgaudas') {
      const secNorm = second ? normalizeSegment(second) : '';
      if (!secNorm) {
        return {
          dialogOpen: true,
          menu: 'root' as StableMenuState,
          horseMode: 'buy' as HorseTransactionMode,
          selectedHorse: null,
          selectedItem: null,
          selectedRule: RIDING_RULE_TOPICS[0],
        };
      }
      const matchedMenu = STABLE_SLUG_TO_MENU[secNorm];
      if (matchedMenu === 'horses') {
        const thirdNorm = third ? normalizeSegment(third) : '';
        if (thirdNorm === 'nuoma' || thirdNorm === 'rent') {
          return {
            dialogOpen: true,
            menu: 'horses' as StableMenuState,
            horseMode: 'rent' as HorseTransactionMode,
            selectedHorse: null,
            selectedItem: null,
            selectedRule: RIDING_RULE_TOPICS[0],
          };
        }
        const horseInList = findBySlugOrId(STABLE_HORSES, third);
        return {
          dialogOpen: true,
          menu: 'horses' as StableMenuState,
          horseMode: 'buy' as HorseTransactionMode,
          selectedHorse: horseInList,
          selectedItem: null,
          selectedRule: RIDING_RULE_TOPICS[0],
        };
      }
      if (matchedMenu === 'rules') {
        const rule = findBySlugOrId(RIDING_RULE_TOPICS, third) ?? RIDING_RULE_TOPICS[0];
        return {
          dialogOpen: true,
          menu: 'rules' as StableMenuState,
          horseMode: 'buy' as HorseTransactionMode,
          selectedHorse: null,
          selectedItem: null,
          selectedRule: rule,
        };
      }
      if (matchedMenu) {
        return {
          dialogOpen: true,
          menu: matchedMenu,
          horseMode: 'buy' as HorseTransactionMode,
          selectedHorse: null,
          selectedItem: null,
          selectedRule: RIDING_RULE_TOPICS[0],
        };
      }
      const horseInNpc = findBySlugOrId(STABLE_HORSES, second);
      if (horseInNpc) {
        return {
          dialogOpen: true,
          menu: 'horses' as StableMenuState,
          horseMode: 'buy' as HorseTransactionMode,
          selectedHorse: horseInNpc,
          selectedItem: null,
          selectedRule: RIDING_RULE_TOPICS[0],
        };
      }
      const itemInNpc = findBySlugOrId(SADDLER_ITEMS, second);
      if (itemInNpc) {
        return {
          dialogOpen: true,
          menu: (itemInNpc.category === 'barding' ? 'barding' : 'tack') as StableMenuState,
          horseMode: 'buy' as HorseTransactionMode,
          selectedHorse: null,
          selectedItem: itemInNpc,
          selectedRule: RIDING_RULE_TOPICS[0],
        };
      }
      return {
        dialogOpen: true,
        menu: 'root' as StableMenuState,
        horseMode: 'buy' as HorseTransactionMode,
        selectedHorse: null,
        selectedItem: null,
        selectedRule: RIDING_RULE_TOPICS[0],
      };
    }

    // Direct menu shorthand (#arklides/zirgai, #arklides/taisykles/...)
    const directMenu = STABLE_SLUG_TO_MENU[first];
    if (directMenu) {
      if (directMenu === 'horses') {
        const secNorm = second ? normalizeSegment(second) : '';
        return {
          dialogOpen: true,
          menu: 'horses' as StableMenuState,
          horseMode: (secNorm === 'nuoma' || secNorm === 'rent'
            ? 'rent'
            : 'buy') as HorseTransactionMode,
          selectedHorse: findBySlugOrId(STABLE_HORSES, second),
          selectedItem: null,
          selectedRule: RIDING_RULE_TOPICS[0],
        };
      }
      if (directMenu === 'rules') {
        return {
          dialogOpen: true,
          menu: 'rules' as StableMenuState,
          horseMode: 'buy' as HorseTransactionMode,
          selectedHorse: null,
          selectedItem: null,
          selectedRule: findBySlugOrId(RIDING_RULE_TOPICS, second) ?? RIDING_RULE_TOPICS[0],
        };
      }
      return {
        dialogOpen: true,
        menu: directMenu,
        horseMode: 'buy' as HorseTransactionMode,
        selectedHorse: null,
        selectedItem: null,
        selectedRule: RIDING_RULE_TOPICS[0],
      };
    }

    // Direct horse (#arklides/<horseSlug>)
    const targetSeg = first === 'preke' || first === 'zirgas' ? second : subPath[0];
    const matchedHorse = findBySlugOrId(STABLE_HORSES, targetSeg);
    if (matchedHorse) {
      return {
        dialogOpen: true,
        menu: 'horses' as StableMenuState,
        horseMode: 'buy' as HorseTransactionMode,
        selectedHorse: matchedHorse,
        selectedItem: null,
        selectedRule: RIDING_RULE_TOPICS[0],
      };
    }

    // Direct tack/barding item (#arklides/<itemSlug>)
    const matchedItem = findBySlugOrId(SADDLER_ITEMS, targetSeg);
    if (matchedItem) {
      return {
        dialogOpen: true,
        menu:
          lastListMenu === 'all_gear' || lastListMenu === 'patarejas'
            ? lastListMenu
            : ((matchedItem.category === 'barding'
                ? 'barding'
                : 'tack') as StableMenuState),
        horseMode: 'buy' as HorseTransactionMode,
        selectedHorse: null,
        selectedItem: matchedItem,
        selectedRule: RIDING_RULE_TOPICS[0],
      };
    }

    return {
      dialogOpen: false,
      menu: 'root' as StableMenuState,
      horseMode: 'buy' as HorseTransactionMode,
      selectedHorse: null,
      selectedItem: null,
      selectedRule: RIDING_RULE_TOPICS[0],
    };
  }, [subPath, lastListMenu]);

  const {
    dialogOpen,
    menu,
    horseMode,
    selectedHorse,
    selectedItem,
    selectedRule,
  } = routeState;

  const tackItems = useMemo(
    () => SADDLER_ITEMS.filter((item) => item.category === 'tack'),
    []
  );

  const bardingItems = useMemo(
    () => SADDLER_ITEMS.filter((item) => item.category === 'barding'),
    []
  );

  const horsesById = useMemo(
    () => new Map(STABLE_HORSES.map((horse) => [horse.id, horse])),
    []
  );

  const saddlerItemsById = useMemo(
    () => new Map(SADDLER_ITEMS.map((item) => [item.id, item])),
    []
  );

  const sceneHotspotItems = useMemo(
    () => SADDLER_ITEMS.filter((item) => Boolean(item.sceneHotspot)),
    []
  );

  const setMenu = (nextMenu: StableMenuState) => {
    setLastListMenu(nextMenu);
    if (nextMenu === 'root') {
      onNavigateSubPath?.(['balninkas']);
    } else if (nextMenu === 'rules') {
      onNavigateSubPath?.(['balninkas', 'taisykles', getItemSlug(selectedRule)]);
    } else {
      onNavigateSubPath?.(['balninkas', STABLE_MENU_TO_SLUG[nextMenu]]);
    }
  };

  const setHorseMode = (mode: HorseTransactionMode) => {
    setLastListMenu('horses');
    onNavigateSubPath?.(
      mode === 'rent' ? ['balninkas', 'zirgai', 'nuoma'] : ['balninkas', 'zirgai']
    );
  };

  const setSelectedHorse = (horse: StableHorse | null) => {
    if (!horse) {
      setMenu('horses');
      return;
    }
    setLastListMenu('horses');
    onNavigateSubPath?.([getItemSlug(horse)]);
  };

  const setSelectedItem = (item: SaddlerItem | null) => {
    if (!item) {
      const backMenu: StableMenuState =
        menu === 'all_gear' || menu === 'patarejas'
          ? menu
          : selectedItem?.category === 'barding'
          ? 'barding'
          : 'tack';
      setMenu(backMenu);
      return;
    }
    if (menu === 'all_gear' || menu === 'patarejas') {
      setLastListMenu(menu);
    } else {
      setLastListMenu(item.category === 'barding' ? 'barding' : 'tack');
    }
    onNavigateSubPath?.([getItemSlug(item)]);
  };

  const setSelectedRule = (rule: RidingRuleTopic) => {
    setLastListMenu('rules');
    onNavigateSubPath?.(['balninkas', 'taisykles', getItemSlug(rule)]);
  };

  const openSaddlerMenu = (initialMenu: StableMenuState = 'root') => {
    setHoveredOption(initialMenu === 'root' ? 'horses' : null);
    setMenu(initialMenu);
  };

  const handleHorseHotspotClick = (horse: StableHorse) => {
    setLastListMenu('horses');
    onNavigateSubPath?.([getItemSlug(horse)]);
  };

  const handleSceneItemClick = (item: SaddlerItem) => {
    setLastListMenu(item.category === 'barding' ? 'barding' : 'tack');
    onNavigateSubPath?.([getItemSlug(item)]);
  };

  const closeDialog = () => {
    setLastListMenu('root');
    onNavigateSubPath?.([]);
  };

  const currentGearList =
    menu === 'tack'
      ? tackItems
      : menu === 'barding'
      ? bardingItems
      : SADDLER_ITEMS;

  const anyDialogOpen = Boolean(isGlobalMenuOpen || dialogOpen);

  return (
    <PanoramicScene
      imageSrc={`${import.meta.env.BASE_URL}images/stable.jpg`}
      imageAlt="Arklidžių vidus"
      loadingTitle="Arklidės"
      loadingSubtitle="Atveriami arklidžių vartai…"
      aspectRatio={1024 / 571}
      initialScrollRatio={0.55}
      vignetteBackground="radial-gradient(circle at center, transparent 56%, rgba(12, 10, 9, 0.72) 100%)"
      ambientLayer={<AmbientEffects scene="stable" />}
      renderHotspots={() => (
        <>
          {/* 1. SADDLER (BALNINKAS) NPC HOTSPOT */}
          <a
            href={buildHash('stable', ['balninkas'])}
            draggable={false}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              openSaddlerMenu('root');
            }}
            onMouseEnter={() =>
              setHoveredLabel(
                `${STABLE_SADDLER.name} — Žirgai, balnai, šarvai ir D&D jojimo taisyklės`
              )
            }
            onMouseLeave={() => setHoveredLabel(null)}
            style={{
              left: `${STABLE_SADDLER.hotspot.x}%`,
              top: `${STABLE_SADDLER.hotspot.y}%`,
              width: `${STABLE_SADDLER.hotspot.width}%`,
              height: `${STABLE_SADDLER.hotspot.height}%`,
            }}
            aria-label={STABLE_SADDLER.name}
            className="no-underline absolute z-20 rounded-2xl cursor-pointer transition-all duration-300 hover:bg-amber-400/15 hover:ring-2 hover:ring-amber-300/85 hover:shadow-[0_0_32px_rgba(251,191,36,0.5)] flex flex-col items-center justify-center gap-1.5 group"
          >
            {showHotspotHints && (
              <>
                <span className="w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-stone-950 shadow-[0_0_10px_rgba(251,191,36,0.95)] group-hover:scale-125 transition-transform shrink-0" />
                <span className="px-2.5 py-0.5 rounded-full bg-stone-950/90 border border-amber-400/85 text-amber-100 font-display text-[11px] md:text-xs font-bold whitespace-nowrap shadow-lg group-hover:scale-105 group-hover:bg-amber-900/95 group-hover:border-amber-300 transition-all">
                  {STABLE_SADDLER.name}
                </span>
              </>
            )}
          </a>

          {/* 2. THREE HORSES IN THEIR STALLS */}
          {STABLE_HORSES.map((horse) => {
            const labelAbove = horse.id === 'horse-warhorse';
            return (
              <a
                key={horse.id}
                href={buildHash('stable', [getItemSlug(horse)])}
                draggable={false}
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  handleHorseHotspotClick(horse);
                }}
                onMouseEnter={() =>
                  setHoveredLabel(
                    `${horse.name} (${horse.dndTerm}) — Pirkti: ${horse.buyPrice} • Nuoma: ${horse.rentPricePerDay}`
                  )
                }
                onMouseLeave={() => setHoveredLabel(null)}
                style={{
                  left: `${horse.hotspot.x}%`,
                  top: `${horse.hotspot.y}%`,
                  width: `${horse.hotspot.width}%`,
                  height: `${horse.hotspot.height}%`,
                }}
                aria-label={horse.name}
                className={`no-underline absolute z-20 rounded-2xl cursor-pointer transition-all duration-300 hover:bg-emerald-400/12 hover:ring-2 hover:ring-amber-300/80 hover:shadow-[0_0_26px_rgba(251,191,36,0.45)] flex ${
                  labelAbove ? 'flex-col-reverse' : 'flex-col'
                } items-center justify-center gap-1.5 group`}
              >
                {showHotspotHints && (
                  <>
                    <span className="w-3.5 h-3.5 rounded-full bg-amber-300 border-2 border-stone-950 shadow-[0_0_10px_rgba(251,191,36,0.95)] group-hover:scale-125 group-hover:bg-emerald-300 transition-all shrink-0" />
                    <span className="px-2.5 py-0.5 rounded-full bg-stone-950/90 border border-amber-500/80 text-amber-100 font-display text-[11px] font-bold whitespace-nowrap shadow-lg group-hover:scale-105 group-hover:bg-amber-950/95 group-hover:border-amber-300 transition-all">
                      {horse.hotspot.label}
                    </span>
                  </>
                )}
              </a>
            );
          })}

          {/* 3. DIRECT TACK & BARDING SCENE HOTSPOTS */}
          {sceneHotspotItems.map((item) => {
            const hotspot = item.sceneHotspot!;
            const justifyClass =
              hotspot.labelAlign === 'top'
                ? 'justify-start pt-1'
                : hotspot.labelAlign === 'bottom'
                ? 'justify-end pb-1'
                : 'justify-center';
            const alignClass =
              hotspot.labelHAlign === 'left'
                ? 'items-start pl-1'
                : hotspot.labelHAlign === 'right'
                ? 'items-end pr-1'
                : 'items-center';

            return (
              <a
                key={item.id}
                href={buildHash('stable', [getItemSlug(item)])}
                draggable={false}
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  handleSceneItemClick(item);
                }}
                onMouseEnter={() =>
                  setHoveredLabel(`${hotspot.label}: ${item.name} (${item.price})`)
                }
                onMouseLeave={() => setHoveredLabel(null)}
                style={{
                  left: `${hotspot.x}%`,
                  top: `${hotspot.y}%`,
                  width: `${hotspot.width}%`,
                  height: `${hotspot.height}%`,
                }}
                aria-label={item.name}
                className={`no-underline absolute z-20 hover:z-30 rounded-xl cursor-pointer transition-all duration-200 hover:bg-amber-300/20 hover:ring-2 hover:ring-amber-300 hover:shadow-[0_0_20px_rgba(251,191,36,0.55)] flex ${
                  hotspot.labelAbove ? 'flex-col-reverse' : 'flex-col'
                } ${alignClass} ${justifyClass} gap-0.5 group`}
              >
                {showHotspotHints && (
                  <>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 border-2 border-stone-950 shadow-[0_0_8px_rgba(251,191,36,0.95)] group-hover:scale-125 transition-transform shrink-0" />
                    <span className="px-1.5 py-0.5 rounded-full bg-stone-950/90 border border-amber-400/75 text-amber-100 font-display text-[9.5px] sm:text-[10.5px] font-bold leading-tight whitespace-nowrap shadow-md group-hover:scale-105 group-hover:bg-amber-900/95 group-hover:border-amber-300 transition-all">
                      {hotspot.label}
                    </span>
                  </>
                )}
              </a>
            );
          })}
        </>
      )}
    >
      {/* Top Left Header & Hints Toggle */}
      <div className="absolute top-3 left-3 right-16 sm:top-4 sm:left-4 sm:right-auto z-30 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 pointer-events-none">
        <div className="pointer-events-auto px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-stone-950/85 border border-amber-700/60 backdrop-blur-md shadow-lg max-w-full">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0" />
            <div className="min-w-0">
              <h1 className="font-display text-sm sm:text-base md:text-lg font-bold text-amber-200 leading-tight truncate">
                Miestelio Arklidės ir Balninė
              </h1>
              <p className="text-[11px] sm:text-xs text-amber-400/80 leading-snug">
                <span className="hidden sm:inline">
                  Kalbėkitės su balninku, apžiūrėkite 3 žirgus garduose arba spauskite ant pakinktų
                </span>
                <span className="sm:hidden">
                  Slinkite arklides arba rinkitės veiksmą apačioje
                </span>
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowHotspotHints((prev) => !prev)}
          className="pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-stone-900/85 hover:bg-stone-800 border border-amber-700/50 text-amber-200 text-[11px] sm:text-xs font-display tracking-wider uppercase transition-all shadow-md"
        >
          <Eye className="w-3.5 h-3.5 text-amber-400" />
          {showHotspotHints ? 'Slėpti žymeklius' : 'Rodyti žymeklius'}
        </button>
      </div>

      {/* Desktop Hover Tooltip Banner */}
      {hoveredLabel && !dialogOpen && (
        <div className="hidden md:block pointer-events-none fixed bottom-24 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-full bg-stone-950/92 border border-amber-500/70 text-amber-100 text-xs md:text-sm font-semibold shadow-xl">
          {hoveredLabel}
        </div>
      )}

      {/* Mobile Bottom Quick-Access Bar */}
      {!anyDialogOpen && (
        <nav
          aria-label="Arklidžių veiksmai"
          className="md:hidden fixed bottom-3 inset-x-3 z-30 grid grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-stone-950/90 border border-amber-700/60 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.85)]"
        >
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center justify-center gap-1 px-2 py-2 rounded-xl bg-stone-900/90 active:bg-stone-800 border border-stone-600/70 text-stone-200 font-display text-[11px] font-bold whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>Išeiti</span>
          </button>
          <button
            type="button"
            onClick={() => openSaddlerMenu('root')}
            className="inline-flex items-center justify-center gap-1 px-2 py-2 rounded-xl bg-amber-950/75 active:bg-amber-800/80 border border-amber-500/50 text-amber-100 font-display text-[11px] font-bold whitespace-nowrap"
          >
            <Shield className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Balninkas</span>
          </button>
          <button
            type="button"
            onClick={() => openSaddlerMenu('horses')}
            className="inline-flex items-center justify-center gap-1 px-2 py-2 rounded-xl bg-emerald-950/75 active:bg-emerald-800/80 border border-emerald-500/50 text-emerald-100 font-display text-[11px] font-bold whitespace-nowrap"
          >
            <Compass className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <span>Žirgai</span>
          </button>
          <button
            type="button"
            onClick={() => openSaddlerMenu('rules')}
            className="inline-flex items-center justify-center gap-1 px-2 py-2 rounded-xl bg-sky-950/75 active:bg-sky-800/80 border border-sky-400/50 text-sky-100 font-display text-[11px] font-bold whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5 text-sky-300 shrink-0" />
            <span>Taisyklės</span>
          </button>
        </nav>
      )}

      {/* SADDLER DIALOGUE WINDOW (Prototype I Shield Design) */}
      {dialogOpen && (
        <ShieldDialogFrame
          titlePlaque={STABLE_SADDLER.name}
          subtitlePlaque={STABLE_SADDLER.role}
          onClose={closeDialog}
          position="bottom"
          maxWidthClass="max-w-5xl"
        >
          {/* ======================== ROOT MENU ======================== */}
          {menu === 'root' && !selectedHorse && !selectedItem && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center">
              <p className="md:hidden text-amber-100/90 italic text-xs sm:text-sm leading-snug pb-2 border-b border-amber-700/35">
                „{STABLE_SADDLER.greeting}“
              </p>
              <div className="md:col-span-6 space-y-1.5 pl-1 md:pl-3">
                <ShieldOption
                  label="Žirgai (Pirkti arba išsinuomoti — 3 žirgai)"
                  active={hoveredOption === 'horses'}
                  onMouseEnter={() => setHoveredOption('horses')}
                  onClick={() => setMenu('horses')}
                />
                <ShieldOption
                  label="Balnai, kamanos ir balnakrepšiai"
                  rightBadge="5 prekės"
                  active={hoveredOption === 'tack'}
                  onMouseEnter={() => setHoveredOption('tack')}
                  onClick={() => setMenu('tack')}
                />
                <ShieldOption
                  label="Žirgo šarvai ir gūnios (Barding)"
                  rightBadge="4 prekės"
                  active={hoveredOption === 'barding'}
                  onMouseEnter={() => setHoveredOption('barding')}
                  onClick={() => setMenu('barding')}
                />
                <ShieldOption
                  label="Jojimo taisyklės D&D 5e (Balninko pamoka)"
                  rightBadge="5 temos"
                  active={hoveredOption === 'rules'}
                  onMouseEnter={() => setHoveredOption('rules')}
                  onClick={() => setMenu('rules')}
                />
                <ShieldOption
                  label="✦ Patarimas pagal tavo lygį ir klasę"
                  rightBadge="1–20 l."
                  active={hoveredOption === 'patarejas'}
                  onMouseEnter={() => setHoveredOption('patarejas')}
                  onClick={() => setMenu('patarejas')}
                />
                <ShieldOption
                  label="Nieko nereikia (Uždaryti)"
                  active={hoveredOption === 'close'}
                  onMouseEnter={() => setHoveredOption('close')}
                  onClick={closeDialog}
                  muted
                />
              </div>

              <div className="hidden md:block md:col-span-6 md:border-l border-amber-700/35 md:pl-6 space-y-3.5">
                <p className="text-amber-100/95 italic text-base md:text-lg leading-relaxed">
                  „{STABLE_SADDLER.greeting}“
                </p>
                <div className="p-3 rounded bg-amber-950/35 border border-amber-600/40 text-xs sm:text-sm text-amber-200/90 leading-relaxed">
                  <span className="font-display uppercase tracking-wider text-amber-400 font-bold block mb-1 text-[11px]">
                    Baltų kraštų tradicija
                  </span>
                  {STABLE_SADDLER.culturalContext}
                </div>
              </div>
            </div>
          )}

          {/* ======================== HORSES LIST ======================== */}
          {menu === 'horses' && !selectedHorse && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700/80 pb-2.5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-display text-sm uppercase tracking-widest text-amber-400 font-bold">
                    Arklidžių žirgai (3 pasirinkimai)
                  </span>
                  <div className="inline-flex rounded border border-amber-700/60 bg-black/50 p-0.5">
                    <button
                      type="button"
                      onClick={() => setHorseMode('buy')}
                      className={`px-2.5 py-0.5 rounded text-xs font-display font-bold uppercase tracking-wider transition-colors ${
                        horseMode === 'buy'
                          ? 'bg-amber-600/80 text-stone-950'
                          : 'text-stone-300 hover:text-amber-200'
                      }`}
                    >
                      Pirkti
                    </button>
                    <button
                      type="button"
                      onClick={() => setHorseMode('rent')}
                      className={`px-2.5 py-0.5 rounded text-xs font-display font-bold uppercase tracking-wider transition-colors ${
                        horseMode === 'rent'
                          ? 'bg-emerald-500/80 text-stone-950'
                          : 'text-stone-300 hover:text-emerald-200'
                      }`}
                    >
                      Išsinuomoti
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMenu('root')}
                  className="text-sm text-[#fef08a] hover:underline font-serif italic"
                >
                  ‹ Atgal į pagrindinį meniu
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {STABLE_HORSES.map((horse) => (
                  <button
                    key={horse.id}
                    type="button"
                    onClick={() => setSelectedHorse(horse)}
                    className="text-left p-3.5 rounded-lg bg-black/45 hover:bg-amber-950/35 border border-stone-700/85 hover:border-amber-400/80 transition-all flex flex-col justify-between gap-3 group"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-[#fef08a] group-hover:text-amber-200 leading-snug">
                          {horse.name}
                        </h3>
                      </div>
                      <p className="text-xs text-stone-400 italic">
                        {horse.dndTerm} • {horse.size}
                      </p>
                      <p className="text-sm text-stone-200 leading-snug pt-1">
                        {horse.description}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-stone-800">
                      <div className="grid grid-cols-3 gap-1.5 text-center text-[11px]">
                        <div className="rounded bg-stone-900/80 border border-stone-700/70 py-1 px-1">
                          <div className="text-stone-400 uppercase font-display">Greitis</div>
                          <div className="text-amber-200 font-bold">{horse.speed.split(' ')[0]} ft.</div>
                        </div>
                        <div className="rounded bg-stone-900/80 border border-stone-700/70 py-1 px-1">
                          <div className="text-stone-400 uppercase font-display">HP / AC</div>
                          <div className="text-amber-200 font-bold">
                            {horse.hp.split(' ')[0]} / {horse.ac}
                          </div>
                        </div>
                        <div className="rounded bg-stone-900/80 border border-stone-700/70 py-1 px-1">
                          <div className="text-stone-400 uppercase font-display">Krovinys</div>
                          <div className="text-amber-200 font-bold">
                            {horse.carryingCapacity.split(' ')[0]} lb.
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span
                          className={`font-display text-xs font-bold ${
                            horseMode === 'buy' ? 'text-[#fef08a]' : 'text-emerald-300'
                          }`}
                        >
                          {horseMode === 'buy'
                            ? `Pirkti: ${horse.buyPrice}`
                            : `Nuoma: ${horse.rentPricePerDay}`}
                        </span>
                        <span className="text-xs text-amber-400 font-display group-hover:translate-x-0.5 transition-transform">
                          Plačiau ❯
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded bg-black/40 border border-stone-700/80 text-xs sm:text-sm text-stone-300 space-y-1">
                <div className="font-display uppercase tracking-wider text-amber-400 font-bold text-[11px]">
                  {horseMode === 'rent' ? 'Nuomos sąlygos ir užstatas' : 'Pirkimo ir nuomos pastaba'}
                </div>
                <p className="leading-relaxed">{STABLE_RENTAL_TERMS.summary}</p>
                {horseMode === 'rent' && (
                  <ul className="list-disc pl-5 space-y-0.5 text-stone-300/95 pt-1">
                    {STABLE_RENTAL_TERMS.details.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {/* ======================== SELECTED HORSE DETAIL ======================== */}
          {menu === 'horses' && selectedHorse && (
            <div className="space-y-3.5">
              {/* Top Bar with quick switch between the 3 horses */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700 pb-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {STABLE_HORSES.map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => setSelectedHorse(h)}
                      className={`px-2.5 py-1 rounded font-display text-xs font-bold transition-all ${
                        h.id === selectedHorse.id
                          ? 'bg-amber-500/25 border border-[#fef08a] text-[#fef08a]'
                          : 'bg-black/35 border border-stone-700 text-stone-300 hover:border-amber-400/60 hover:text-amber-100'
                      }`}
                    >
                      {h.name}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedHorse(null)}
                  className="text-sm text-[#fef08a] hover:underline font-serif italic"
                >
                  ‹ Visi 3 žirgai
                </button>
              </div>

              {/* Horse Header + Dual Pricing (Buy & Rent) */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#fef08a]">
                    {selectedHorse.name}{' '}
                    <span className="text-sm font-normal text-stone-400 italic">
                      ({selectedHorse.dndTerm} • {selectedHorse.size})
                    </span>
                  </h3>
                  <p className="text-amber-200/95 italic text-sm sm:text-base mt-1">
                    {selectedHorse.saddlerComment}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <div className="px-3 py-1.5 rounded bg-amber-950/90 border border-amber-400/80 text-xs">
                    <span className="block font-display uppercase text-[10px] text-amber-300">
                      Pirkti visam laikui
                    </span>
                    <span className="font-display font-bold text-sm text-[#fef08a]">
                      {selectedHorse.buyPrice}
                    </span>
                  </div>
                  <div className="px-3 py-1.5 rounded bg-emerald-950/85 border border-emerald-400/70 text-xs">
                    <span className="block font-display uppercase text-[10px] text-emerald-300">
                      Išsinuomoti
                    </span>
                    <span className="font-display font-bold text-sm text-emerald-100">
                      {selectedHorse.rentPricePerDay}
                    </span>
                    <span className="block text-[10px] text-emerald-200/80">
                      {selectedHorse.rentDeposit}
                    </span>
                  </div>
                </div>
              </div>

              {/* D&D 5e Statblock Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs sm:text-sm">
                <div className="p-2.5 rounded bg-black/45 border border-stone-700/80">
                  <span className="block font-display uppercase text-[10px] text-amber-400">
                    Šarvų klasė (AC)
                  </span>
                  <span className="font-bold text-stone-100">
                    AC {selectedHorse.ac}{' '}
                    <span className="text-stone-400 font-normal text-xs">(be šarvų)</span>
                  </span>
                </div>
                <div className="p-2.5 rounded bg-black/45 border border-stone-700/80">
                  <span className="block font-display uppercase text-[10px] text-amber-400">
                    Gyvybė (HP)
                  </span>
                  <span className="font-bold text-stone-100">{selectedHorse.hp}</span>
                </div>
                <div className="p-2.5 rounded bg-black/45 border border-stone-700/80">
                  <span className="block font-display uppercase text-[10px] text-amber-400">
                    Greitis (Speed)
                  </span>
                  <span className="font-bold text-stone-100">{selectedHorse.speed}</span>
                </div>
                <div className="p-2.5 rounded bg-black/45 border border-stone-700/80">
                  <span className="block font-display uppercase text-[10px] text-amber-400">
                    Nešamoji galia
                  </span>
                  <span className="font-bold text-stone-100">
                    {selectedHorse.carryingCapacity}
                  </span>
                </div>
              </div>

              {/* 6 Ability Scores */}
              <div className="grid grid-cols-6 gap-1.5 text-center text-xs">
                {(
                  [
                    ['STR', selectedHorse.abilities.str],
                    ['DEX', selectedHorse.abilities.dex],
                    ['CON', selectedHorse.abilities.con],
                    ['INT', selectedHorse.abilities.int],
                    ['WIS', selectedHorse.abilities.wis],
                    ['CHA', selectedHorse.abilities.cha],
                  ] as const
                ).map(([stat, val]) => (
                  <div
                    key={stat}
                    className="py-1.5 px-1 rounded bg-stone-900/75 border border-stone-700/70"
                  >
                    <div className="font-display text-[10px] text-amber-400 font-bold">
                      {stat}
                    </div>
                    <div className="text-stone-100 font-semibold">{val}</div>
                  </div>
                ))}
              </div>

              {/* Description, Attack, Special Trait & Best For */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="p-3 rounded bg-black/40 border border-stone-700/80 space-y-1.5">
                  <div className="text-xs font-display uppercase text-amber-400 font-bold">
                    Aprašymas ir išvaizda garde
                  </div>
                  <p className="text-stone-200 leading-relaxed">{selectedHorse.description}</p>
                  <p className="text-stone-400 italic text-xs leading-relaxed">
                    {selectedHorse.visualDescription}
                  </p>
                </div>

                <div className="p-3 rounded bg-black/40 border border-stone-700/80 space-y-2">
                  <div>
                    <div className="text-xs font-display uppercase text-amber-400 font-bold mb-0.5">
                      Ataka ir kovos savybės
                    </div>
                    <p className="text-stone-200 leading-relaxed">{selectedHorse.attack}</p>
                  </div>

                  {selectedHorse.specialTrait && (
                    <div className="p-2 rounded bg-amber-950/45 border border-amber-500/45 text-xs sm:text-sm text-amber-100 leading-relaxed">
                      <span className="inline-flex items-center gap-1 font-display uppercase text-[11px] text-[#fef08a] font-bold mr-1">
                        <Sparkles className="w-3 h-3" />
                        Ypatinga savybė:
                      </span>
                      {selectedHorse.specialTrait}
                    </div>
                  )}

                  <div className="text-xs text-stone-300">
                    <strong className="text-amber-300">Kam geriausiai tinka:</strong>{' '}
                    {selectedHorse.bestFor}
                  </div>
                </div>
              </div>

              {/* Quick shortcuts to gear or riding rules */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-800 text-xs">
                <span className="text-stone-400">
                  Į nuomą įeina paprastos kamanos ir balnas • Pašaras: 5 denarai / d.
                </span>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setMenu('tack')}
                    className="text-amber-300 hover:text-[#fef08a] font-display uppercase tracking-wider font-bold"
                  >
                    [Rinktis balną]
                  </button>
                  <button
                    type="button"
                    onClick={() => setMenu('barding')}
                    className="text-amber-300 hover:text-[#fef08a] font-display uppercase tracking-wider font-bold"
                  >
                    [Rinktis žirgo šarvus]
                  </button>
                  <button
                    type="button"
                    onClick={() => setMenu('rules')}
                    className="text-sky-300 hover:text-sky-100 font-display uppercase tracking-wider font-bold"
                  >
                    [Jojimo taisyklės]
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ======================== SADDLER GEAR & BARDING LIST ======================== */}
          {(menu === 'tack' || menu === 'barding' || menu === 'all_gear') && !selectedItem && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700/80 pb-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMenu('tack')}
                    className={`px-2.5 py-1 rounded font-display text-xs uppercase tracking-wider font-bold transition-colors ${
                      menu === 'tack'
                        ? 'bg-amber-500/25 border border-[#fef08a] text-[#fef08a]'
                        : 'bg-black/35 border border-stone-700 text-stone-300 hover:text-amber-200'
                    }`}
                  >
                    Balnai ir pakinktai (5)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMenu('barding')}
                    className={`px-2.5 py-1 rounded font-display text-xs uppercase tracking-wider font-bold transition-colors ${
                      menu === 'barding'
                        ? 'bg-amber-500/25 border border-[#fef08a] text-[#fef08a]'
                        : 'bg-black/35 border border-stone-700 text-stone-300 hover:text-amber-200'
                    }`}
                  >
                    Žirgo šarvai / Barding (4)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMenu('all_gear')}
                    className={`px-2.5 py-1 rounded font-display text-xs uppercase tracking-wider font-bold transition-colors ${
                      menu === 'all_gear'
                        ? 'bg-amber-500/25 border border-[#fef08a] text-[#fef08a]'
                        : 'bg-black/35 border border-stone-700 text-stone-300 hover:text-amber-200'
                    }`}
                  >
                    Visa lentelė (9)
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setMenu('root')}
                  className="text-sm text-[#fef08a] hover:underline font-serif italic"
                >
                  ‹ Atgal į pagrindinį meniu
                </button>
              </div>

              <p className="text-xs sm:text-sm text-amber-200/85 italic">
                {STABLE_SADDLER.culturalContext}
              </p>

              {/* Full Reference Table when viewing all 9 items, or clean ShieldOption list per category */}
              {menu === 'all_gear' ? (
                <div className="overflow-x-auto rounded border border-stone-700/80 bg-black/40">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-stone-700 bg-amber-950/40 text-amber-300 font-display uppercase text-[11px] tracking-wider">
                        <th className="py-2 px-3">XV a. baltiškas pavadinimas</th>
                        <th className="py-2 px-3">Oficialus 5e terminas</th>
                        <th className="py-2 px-3 whitespace-nowrap">Kaina</th>
                        <th className="py-2 px-3 whitespace-nowrap">Svoris / Savybės</th>
                        <th className="py-2 px-3 hidden md:table-cell">Aprašymas</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-800/80">
                      {SADDLER_ITEMS.map((item) => (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedItem(item)}
                          className="hover:bg-amber-900/25 cursor-pointer transition-colors"
                        >
                          <td className="py-2 px-3 font-bold text-[#fef08a]">{item.name}</td>
                          <td className="py-2 px-3 text-stone-400 italic">{item.dndTerm}</td>
                          <td className="py-2 px-3 text-amber-200 font-display font-bold whitespace-nowrap">
                            {item.price}
                          </td>
                          <td className="py-2 px-3 text-emerald-200 whitespace-nowrap">
                            {item.weightOrProps}
                          </td>
                          <td className="py-2 px-3 text-stone-300 hidden md:table-cell">
                            {item.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-y-1">
                  {currentGearList.map((item) => (
                    <ShieldOption
                      key={item.id}
                      size="md"
                      label={`${item.name} (${item.dndTerm})`}
                      rightBadge={`${item.price} • ${item.weightOrProps}`}
                      active={hoveredOption === item.id}
                      onMouseEnter={() => setHoveredOption(item.id)}
                      onClick={() => setSelectedItem(item)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ======================== SELECTED SADDLER ITEM DETAIL ======================== */}
          {selectedItem && (
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700 pb-2">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#fef08a]">
                    {selectedItem.name}{' '}
                    <span className="text-sm font-normal text-stone-400 italic">
                      ({selectedItem.dndTerm})
                    </span>
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span className="px-3 py-0.5 rounded bg-amber-950 border border-amber-400 text-[#fef08a] font-display text-xs sm:text-sm font-bold">
                    Kaina: {selectedItem.price}
                  </span>
                  <span className="px-3 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/70 text-emerald-200 font-display text-xs sm:text-sm font-bold">
                    {selectedItem.weightOrProps}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="text-sm text-[#fef08a] hover:underline font-serif italic"
                  >
                    ‹ Grįžti į sąrašą
                  </button>
                </div>
              </div>

              <p className="text-amber-200 italic text-base md:text-lg">
                {selectedItem.saddlerComment}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="p-3 rounded bg-black/40 border border-stone-700/80">
                  <div className="text-xs font-display uppercase text-amber-400 font-bold mb-1">
                    Aprašymas ir kultūrinis kontekstas
                  </div>
                  <p className="text-stone-200 leading-relaxed">{selectedItem.description}</p>
                </div>
                <div className="p-3 rounded bg-black/40 border border-stone-700/80">
                  <div className="text-xs font-display uppercase text-amber-400 font-bold mb-1">
                    D&D 5e taisyklė ir savybės
                  </div>
                  <p className="text-stone-200 leading-relaxed">
                    {selectedItem.mechanicalRule}
                  </p>
                </div>
                <div className="md:col-span-2 p-3 rounded bg-black/40 border border-stone-700/80">
                  <div className="text-xs font-display uppercase text-amber-400 font-bold mb-1">
                    Kada ir kam geriausia naudoti
                  </div>
                  <p className="text-stone-200 leading-relaxed">{selectedItem.whenToUse}</p>
                </div>
              </div>
            </div>
          )}

          {/* ======================== D&D 5E RIDING RULES LESSON ======================== */}
          {menu === 'rules' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700/80 pb-2">
                <span className="font-display text-sm uppercase tracking-widest text-amber-400 font-bold">
                  Balninko pamoka: D&D 5e jojimo taisyklės
                </span>
                <button
                  type="button"
                  onClick={() => setMenu('root')}
                  className="text-sm text-[#fef08a] hover:underline font-serif italic"
                >
                  ‹ Atgal į pagrindinį meniu
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                {/* Left: Topic Selector */}
                <div className="md:col-span-5 space-y-1 border-b md:border-b-0 md:border-r border-stone-700/70 pb-3 md:pb-0 md:pr-4">
                  <div className="text-xs font-display uppercase tracking-widest text-stone-400 font-bold mb-1.5">
                    Pasirinkite pamokos temą:
                  </div>
                  {RIDING_RULE_TOPICS.map((topic) => {
                    const active = selectedRule.id === topic.id;
                    return (
                      <ShieldOption
                        key={topic.id}
                        size="sm"
                        label={topic.title}
                        active={active}
                        onClick={() => setSelectedRule(topic)}
                      />
                    );
                  })}

                  <div className="pt-2 border-t border-stone-800 mt-2">
                    <ShieldOption
                      size="sm"
                      label="Apžiūrėti 3 arklidžių žirgus"
                      onClick={() => setMenu('horses')}
                    />
                  </div>
                </div>

                {/* Right: Rule Lesson Details */}
                <div className="md:col-span-7 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base md:text-lg font-bold text-[#fef08a]">
                      {selectedRule.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded bg-stone-900 border border-amber-600/50 text-[11px] font-display text-amber-300">
                      {selectedRule.dndReference}
                    </span>
                  </div>

                  <p className="text-amber-200/95 italic text-sm md:text-base leading-relaxed">
                    {selectedRule.saddlerIntro}
                  </p>

                  <div className="space-y-2.5">
                    {selectedRule.rules.map((rule, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded bg-black/45 border border-stone-700/80"
                      >
                        <div className="font-display text-xs sm:text-sm font-bold text-amber-300 mb-0.5">
                          {rule.heading}
                        </div>
                        <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                          {rule.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="p-2.5 rounded bg-amber-950/45 border border-amber-500/50 text-xs sm:text-sm text-amber-100 leading-relaxed">
                    <strong className="font-display uppercase text-[11px] text-[#fef08a] tracking-wider mr-1.5">
                      Balninko patarimas:
                    </strong>
                    {selectedRule.proTip}
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* ======================== LEVEL & CLASS ADVISOR ======================== */}
          {menu === 'patarejas' && !selectedHorse && !selectedItem && (
            <NpcAdvisorPanel
              idPrefix="stable-advisor"
              headerTitle="Balninko Rimgaudo patarimas pagal tavo lygį ir klasę"
              onBack={() => setMenu('root')}
              classContextMode="general"
              getAdvice={getStableAdvice}
              itemsHeading="Rekomenduojami žirgai ir balnininko prekės (paspausk norėdamas peržiūrėti):"
              resolveItem={(entry) => {
                if (entry.kind === 'horse') {
                  const horse = horsesById.get(entry.itemId);
                  if (!horse) return null;
                  return {
                    entry,
                    name: horse.name,
                    price: `${horse.buyPrice} · Nuoma ${horse.rentPricePerDay}`,
                    onSelect: () => setSelectedHorse(horse),
                  };
                }
                const item = saddlerItemsById.get(entry.itemId);
                if (!item) return null;
                return {
                  entry,
                  name: item.name,
                  price: item.price,
                  onSelect: () => setSelectedItem(item),
                };
              }}
            />
          )}
        </ShieldDialogFrame>
      )}

      {/* Desktop Bottom middle 3/7ths Exit Zone — only appears when all menus/dialogs are closed */}
      <ExitZone onExit={onExit} disabled={anyDialogOpen} />
    </PanoramicScene>
  );
};
