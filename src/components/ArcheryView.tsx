import React, { useMemo, useState } from 'react';
import { ArrowLeft, Eye, GraduationCap, Store, Target } from 'lucide-react';
import { ArcheryItem, ArcheryTopic } from '../types';
import {
  ARCHERY_INSTRUCTOR,
  ARCHERY_ITEMS,
  ARCHERY_MERCHANT,
  ARCHERY_RULES_TOPICS,
  ARCHERY_TIPS_TOPICS,
} from '../data/archeryData';
import { AmbientEffects } from './AmbientEffects';
import { PanoramicScene } from './PanoramicScene';
import { ExitZone } from './ExitZone';
import {
  ArcheryInstructorDialogueWindow,
  ArcheryInstructorTab,
  ArcheryMerchantDialogueWindow,
  ArcheryMerchantMenuState,
} from './ArcheryDialogues';
import {
  buildHash,
  findBySlugOrId,
  getItemSlug,
  isModifiedClick,
  normalizeSegment,
} from '../utils/routing';
import type { SubPathNavigateOptions } from '../App';

interface ArcheryViewProps {
  onExit: () => void;
  isGlobalMenuOpen?: boolean;
  subPath?: string[];
  onNavigateSubPath?: (segments: string[], options?: SubPathNavigateOptions) => void;
}

export const ArcheryView: React.FC<ArcheryViewProps> = ({
  onExit,
  isGlobalMenuOpen = false,
  subPath = [],
  onNavigateSubPath,
}) => {
  const [lastMerchantMenu, setLastMerchantMenu] = useState<ArcheryMerchantMenuState>('root');
  const [showHotspotHints, setShowHotspotHints] = useState(true);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  const weapons = useMemo(
    () => ARCHERY_ITEMS.filter((item) => item.category === 'weapon'),
    []
  );

  const ammoAndCases = useMemo(
    () => ARCHERY_ITEMS.filter((item) => item.category === 'ammo'),
    []
  );

  const counterHotspotItems = useMemo(
    () => ARCHERY_ITEMS.filter((item) => Boolean(item.counterHotspot)),
    []
  );

  const routeState = useMemo(() => {
    const first = subPath[0] ? normalizeSegment(subPath[0]) : '';
    const second = subPath[1];
    const third = subPath[2];

    if (!first) {
      return {
        merchantOpen: false,
        merchantMenu: 'root' as ArcheryMerchantMenuState,
        selectedItem: null as ArcheryItem | null,
        randomTipItem: null as ArcheryItem | null,
        instructorOpen: false,
        instructorTab: 'taisykles' as ArcheryInstructorTab,
        instructorTopic: ARCHERY_RULES_TOPICS[0] as ArcheryTopic | null,
      };
    }

    // 1. Lankininkas (Merchant NPC)
    if (first === 'lankininkas' || first === 'pirklys') {
      const secNorm = second ? normalizeSegment(second) : '';
      if (!secNorm) {
        return {
          merchantOpen: true,
          merchantMenu: 'root' as ArcheryMerchantMenuState,
          selectedItem: null,
          randomTipItem: null,
          instructorOpen: false,
          instructorTab: 'taisykles' as ArcheryInstructorTab,
          instructorTopic: null,
        };
      }
      if (secNorm === 'ginklai' || secNorm === 'saudmenys' || secNorm === 'patarejas') {
        return {
          merchantOpen: true,
          merchantMenu: secNorm as ArcheryMerchantMenuState,
          selectedItem: null,
          randomTipItem: null,
          instructorOpen: false,
          instructorTab: 'taisykles' as ArcheryInstructorTab,
          instructorTopic: null,
        };
      }
      if (secNorm === 'patarimas') {
        const tipItem = findBySlugOrId(ARCHERY_ITEMS, third) ?? ARCHERY_ITEMS[0] ?? null;
        return {
          merchantOpen: true,
          merchantMenu: 'patarimas' as ArcheryMerchantMenuState,
          selectedItem: null,
          randomTipItem: tipItem,
          instructorOpen: false,
          instructorTab: 'taisykles' as ArcheryInstructorTab,
          instructorTopic: null,
        };
      }
      const itemInMerchant = findBySlugOrId(ARCHERY_ITEMS, second);
      if (itemInMerchant) {
        return {
          merchantOpen: true,
          merchantMenu: (itemInMerchant.category === 'weapon'
            ? 'ginklai'
            : 'saudmenys') as ArcheryMerchantMenuState,
          selectedItem: itemInMerchant,
          randomTipItem: null,
          instructorOpen: false,
          instructorTab: 'taisykles' as ArcheryInstructorTab,
          instructorTopic: null,
        };
      }
      return {
        merchantOpen: true,
        merchantMenu: 'root' as ArcheryMerchantMenuState,
        selectedItem: null,
        randomTipItem: null,
        instructorOpen: false,
        instructorTab: 'taisykles' as ArcheryInstructorTab,
        instructorTopic: null,
      };
    }

    // 2. Šaulys mokytojas (Instructor NPC)
    if (first === 'mokytojas' || first === 'saulys-mokytojas' || first === 'instruktorius') {
      const secNorm = second ? normalizeSegment(second) : '';
      if (secNorm === 'patarimai') {
        const topic =
          findBySlugOrId(ARCHERY_TIPS_TOPICS, third) ?? ARCHERY_TIPS_TOPICS[0] ?? null;
        return {
          merchantOpen: false,
          merchantMenu: 'root' as ArcheryMerchantMenuState,
          selectedItem: null,
          randomTipItem: null,
          instructorOpen: true,
          instructorTab: 'patarimai' as ArcheryInstructorTab,
          instructorTopic: topic,
        };
      }
      if (secNorm === 'patarejas') {
        return {
          merchantOpen: false,
          merchantMenu: 'root' as ArcheryMerchantMenuState,
          selectedItem: null,
          randomTipItem: null,
          instructorOpen: true,
          instructorTab: 'patarejas' as ArcheryInstructorTab,
          instructorTopic: null,
        };
      }
      const topic =
        findBySlugOrId(ARCHERY_RULES_TOPICS, secNorm === 'taisykles' ? third : second) ??
        ARCHERY_RULES_TOPICS[0] ??
        null;
      return {
        merchantOpen: false,
        merchantMenu: 'root' as ArcheryMerchantMenuState,
        selectedItem: null,
        randomTipItem: null,
        instructorOpen: true,
        instructorTab: 'taisykles' as ArcheryInstructorTab,
        instructorTopic: topic,
      };
    }

    // 3. Direct archery item (#saudykla/<itemSlug> or #saudykla/preke/<itemSlug>)
    const itemSeg = first === 'preke' ? second : subPath[0];
    const matchedItem = findBySlugOrId(ARCHERY_ITEMS, itemSeg);
    if (matchedItem) {
      return {
        merchantOpen: true,
        merchantMenu:
          lastMerchantMenu === 'patarejas'
            ? 'patarejas'
            : ((matchedItem.category === 'weapon'
                ? 'ginklai'
                : 'saudmenys') as ArcheryMerchantMenuState),
        selectedItem: matchedItem,
        randomTipItem: null,
        instructorOpen: false,
        instructorTab: 'taisykles' as ArcheryInstructorTab,
        instructorTopic: null,
      };
    }

    return {
      merchantOpen: false,
      merchantMenu: 'root' as ArcheryMerchantMenuState,
      selectedItem: null,
      randomTipItem: null,
      instructorOpen: false,
      instructorTab: 'taisykles' as ArcheryInstructorTab,
      instructorTopic: null,
    };
  }, [subPath, lastMerchantMenu]);

  const {
    merchantOpen,
    merchantMenu,
    selectedItem,
    randomTipItem,
    instructorOpen,
    instructorTab,
    instructorTopic,
  } = routeState;

  const navigateArchery = (segments: string[], options?: SubPathNavigateOptions) => {
    onNavigateSubPath?.(segments, options);
  };

  const openMerchantDialog = () => {
    setLastMerchantMenu('root');
    navigateArchery(['lankininkas']);
  };

  const setMerchantMenuAndRoute = (nextMenu: ArcheryMerchantMenuState) => {
    setLastMerchantMenu(nextMenu);
    if (nextMenu === 'root') {
      navigateArchery(['lankininkas']);
    } else if (nextMenu === 'patarimas') {
      pickRandomTip();
    } else {
      navigateArchery(['lankininkas', nextMenu]);
    }
  };

  const openInstructorDialog = (tab: ArcheryInstructorTab = 'taisykles') => {
    if (tab === 'taisykles') {
      navigateArchery(['mokytojas', 'taisykles']);
    } else {
      navigateArchery(['mokytojas', tab]);
    }
  };

  const handleInstructorTopicSelect = (topic: ArcheryTopic) => {
    navigateArchery(['mokytojas', instructorTab, getItemSlug(topic)]);
  };

  const pickRandomTip = () => {
    const pool = ARCHERY_ITEMS;
    if (pool.length === 0) return;
    let next = pool[Math.floor(Math.random() * pool.length)];
    if (randomTipItem && pool.length > 1) {
      const filtered = pool.filter((item) => item.id !== randomTipItem.id);
      next = filtered[Math.floor(Math.random() * filtered.length)];
    }
    setLastMerchantMenu('patarimas');
    navigateArchery(['lankininkas', 'patarimas', getItemSlug(next)]);
  };

  const handleSelectItem = (item: ArcheryItem | null) => {
    if (!item) {
      const targetMenu: ArcheryMerchantMenuState =
        merchantMenu === 'patarejas'
          ? 'patarejas'
          : selectedItem?.category === 'weapon'
          ? 'ginklai'
          : 'saudmenys';
      navigateArchery(['lankininkas', targetMenu]);
      return;
    }
    if (merchantMenu === 'patarejas') {
      setLastMerchantMenu('patarejas');
    } else {
      setLastMerchantMenu(item.category === 'weapon' ? 'ginklai' : 'saudmenys');
    }
    navigateArchery([getItemSlug(item)]);
  };

  const handleDirectItemClick = (item: ArcheryItem) => {
    setLastMerchantMenu(item.category === 'weapon' ? 'ginklai' : 'saudmenys');
    navigateArchery([getItemSlug(item)]);
  };

  const closeAllDialogs = () => {
    setLastMerchantMenu('root');
    navigateArchery([]);
  };

  const anyDialogOpen = Boolean(isGlobalMenuOpen || merchantOpen || instructorOpen);

  return (
    <PanoramicScene
      imageSrc={`${import.meta.env.BASE_URL}images/archery.jpg`}
      imageAlt="Žemaitijos šaudykla ir lankininko dirbtuvė"
      loadingTitle="Šaudykla"
      loadingSubtitle="Įtempiamas lankas…"
      aspectRatio={1376 / 768}
      initialScrollRatio={0.55}
      vignetteBackground="radial-gradient(circle at center, transparent 58%, rgba(12, 10, 9, 0.65) 100%)"
      ambientLayer={<AmbientEffects scene="archery" />}
      renderHotspots={() => (
        <>
          {/* 1. LANKININKAS (ARCHERY MERCHANT) HOTSPOT */}
          <a
            href={buildHash('archery', ['lankininkas'])}
            draggable={false}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              openMerchantDialog();
            }}
            onMouseEnter={() =>
              setHoveredLabel(`${ARCHERY_MERCHANT.name} — Lankai, arbaletai, strėlės ir dėklai`)
            }
            onMouseLeave={() => setHoveredLabel(null)}
            style={{
              left: `${ARCHERY_MERCHANT.hotspot.x}%`,
              top: `${ARCHERY_MERCHANT.hotspot.y}%`,
              width: `${ARCHERY_MERCHANT.hotspot.width}%`,
              height: `${ARCHERY_MERCHANT.hotspot.height}%`,
            }}
            aria-label={ARCHERY_MERCHANT.name}
            className="no-underline absolute z-20 rounded-2xl cursor-pointer transition-all duration-300 hover:bg-amber-400/15 hover:ring-2 hover:ring-amber-300/80 hover:shadow-[0_0_30px_rgba(251,191,36,0.45)] flex flex-col items-center justify-center gap-1.5 group"
          >
            {showHotspotHints && (
              <>
                <span className="w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-stone-950 shadow-[0_0_10px_rgba(251,191,36,0.95)] group-hover:scale-125 transition-transform shrink-0" />
                <span className="px-2.5 py-0.5 rounded-full bg-stone-950/90 border border-amber-400/80 text-amber-100 font-display text-[11px] md:text-xs font-bold whitespace-nowrap shadow-lg group-hover:scale-105 group-hover:bg-amber-900/95 group-hover:border-amber-300 transition-all">
                  {ARCHERY_MERCHANT.name}
                </span>
              </>
            )}
          </a>

          {/* 2. ŠAULYS MOKYTOJAS (INSTRUCTOR) HOTSPOT */}
          <a
            href={buildHash('archery', ['mokytojas', 'taisykles'])}
            draggable={false}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              openInstructorDialog('taisykles');
            }}
            onMouseEnter={() =>
              setHoveredLabel(
                `${ARCHERY_INSTRUCTOR.name} — Šaudymo taisyklės, patarimai ir ką pirkti pagal lygį`
              )
            }
            onMouseLeave={() => setHoveredLabel(null)}
            style={{
              left: `${ARCHERY_INSTRUCTOR.hotspot.x}%`,
              top: `${ARCHERY_INSTRUCTOR.hotspot.y}%`,
              width: `${ARCHERY_INSTRUCTOR.hotspot.width}%`,
              height: `${ARCHERY_INSTRUCTOR.hotspot.height}%`,
            }}
            aria-label={ARCHERY_INSTRUCTOR.name}
            className="no-underline absolute z-20 rounded-2xl cursor-pointer transition-all duration-300 hover:bg-sky-400/15 hover:ring-2 hover:ring-sky-300/80 hover:shadow-[0_0_28px_rgba(56,189,248,0.45)] flex flex-col items-center justify-center gap-1.5 group"
          >
            {showHotspotHints && (
              <>
                <span className="w-3.5 h-3.5 rounded-full bg-sky-300 border-2 border-stone-950 shadow-[0_0_10px_rgba(56,189,248,0.95)] group-hover:scale-125 transition-transform shrink-0" />
                <span className="px-2.5 py-0.5 rounded-full bg-stone-950/90 border border-sky-400/80 text-sky-100 font-display text-[11px] md:text-xs font-bold whitespace-nowrap shadow-lg group-hover:scale-105 group-hover:bg-sky-950/95 group-hover:border-sky-300 transition-all">
                  {ARCHERY_INSTRUCTOR.name}
                </span>
              </>
            )}
          </a>

          {/* 3. DIRECT DISPLAY ITEMS ON RACKS, TABLES & CRATES */}
          {counterHotspotItems.map((item) => {
            const hotspot = item.counterHotspot!;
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
                href={buildHash('archery', [getItemSlug(item)])}
                draggable={false}
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  handleDirectItemClick(item);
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
                className={`no-underline absolute z-20 hover:z-30 rounded-xl cursor-pointer transition-all duration-200 hover:bg-amber-300/20 hover:ring-2 hover:ring-amber-300 hover:shadow-[0_0_20px_rgba(251,191,36,0.6)] flex ${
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
            <Target className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0" />
            <div className="min-w-0">
              <h1 className="font-display text-sm sm:text-base md:text-lg font-bold text-amber-200 leading-tight truncate">
                Šaudykla
              </h1>
              <p className="text-[11px] sm:text-xs text-amber-400/80 leading-snug">
                <span className="hidden sm:inline">
                  Kalbėkitės su lankininku, apžiūrėkite ginklus arba klauskite šaulio mokytojo
                </span>
                <span className="sm:hidden">
                  Slinkite aikštę arba rinkitės veiksmą apačioje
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
      {hoveredLabel && !merchantOpen && !instructorOpen && (
        <div className="hidden md:block pointer-events-none fixed bottom-24 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-full bg-stone-950/90 border border-amber-500/70 text-amber-100 text-xs md:text-sm font-semibold shadow-xl">
          {hoveredLabel}
        </div>
      )}

      {/* Mobile Bottom Quick-Access Bar (Išeiti, Lankininkas, Mokytojas) */}
      {!anyDialogOpen && (
        <nav
          aria-label="Šaudyklos veiksmai"
          className="md:hidden fixed bottom-3 inset-x-3 z-30 flex items-center gap-1.5 p-1.5 rounded-2xl bg-stone-950/90 border border-amber-700/60 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.85)]"
        >
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-stone-900/90 active:bg-stone-800 border border-stone-600/70 text-stone-200 font-display text-xs font-bold whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-amber-300" />
            <span>Išeiti</span>
          </button>
          <button
            type="button"
            onClick={openMerchantDialog}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-amber-950/70 active:bg-amber-800/80 border border-amber-500/50 text-amber-100 font-display text-xs font-bold whitespace-nowrap"
          >
            <Store className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Lankininkas</span>
          </button>
          <button
            type="button"
            onClick={() => openInstructorDialog('patarejas')}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-sky-950/70 active:bg-sky-800/80 border border-sky-400/50 text-sky-100 font-display text-xs font-bold whitespace-nowrap"
          >
            <GraduationCap className="w-3.5 h-3.5 text-sky-300 shrink-0" />
            <span>Mokytojas</span>
          </button>
        </nav>
      )}

      {/* LANKININKAS DIALOGUE */}
      {merchantOpen && (
        <ArcheryMerchantDialogueWindow
          menu={merchantMenu}
          setMenu={setMerchantMenuAndRoute}
          selectedItem={selectedItem}
          setSelectedItem={handleSelectItem}
          randomTipItem={randomTipItem}
          onPickRandomTip={pickRandomTip}
          weapons={weapons}
          ammoAndCases={ammoAndCases}
          onClose={closeAllDialogs}
        />
      )}

      {/* ŠAULYS MOKYTOJAS DIALOGUE */}
      {instructorOpen && (
        <ArcheryInstructorDialogueWindow
          activeTab={instructorTab}
          onSelectTab={openInstructorDialog}
          selectedTopic={instructorTopic}
          onSelectTopic={handleInstructorTopicSelect}
          onInspectShopItem={handleDirectItemClick}
          onClose={closeAllDialogs}
        />
      )}

      {/* Desktop Bottom middle 3/7ths Exit Zone */}
      <ExitZone onExit={onExit} disabled={anyDialogOpen} />
    </PanoramicScene>
  );
};
