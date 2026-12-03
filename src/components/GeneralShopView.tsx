import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Eye,
  Package,
  Search,
  Sparkles,
  Store,
  X,
} from 'lucide-react';
import { GeneralShopCategoryId, GeneralShopItem } from '../types';
import {
  GENERAL_SHOP_CATEGORIES,
  GENERAL_SHOP_ITEMS,
  GENERAL_SHOP_MERCHANT,
} from '../data/generalShopData';
import { AmbientEffects } from './AmbientEffects';
import { PanoramicScene } from './PanoramicScene';
import { ExitZone } from './ExitZone';
import { ShieldDialogFrame, ShieldOption } from './DialoguePrototypes';
import { NpcAdvisorPanel } from './NpcAdvisorPanel';
import { getGeneralShopAdvice } from '../data/generalShopAdvisorData';
import {
  buildHash,
  findBySlugOrId,
  getItemSlug,
  isModifiedClick,
  normalizeSegment,
} from '../utils/routing';
import type { SubPathNavigateOptions } from '../App';

type GeneralShopMenuState =
  | 'root'
  | GeneralShopCategoryId
  | 'all'
  | 'patarejas'
  | 'patarimas';

const GENERAL_MENU_TO_SLUG: Record<Exclude<GeneralShopMenuState, 'root'>, string> = {
  containers: 'talpos',
  lighting: 'apsvietimas',
  camping: 'stovykla',
  tools: 'irankiai',
  hanseatic: 'hanza',
  all: 'visos',
  patarejas: 'patarejas',
  patarimas: 'patarimas',
};

const GENERAL_SLUG_TO_MENU: Record<string, GeneralShopMenuState> = {
  talpos: 'containers',
  containers: 'containers',
  apsvietimas: 'lighting',
  lighting: 'lighting',
  stovykla: 'camping',
  camping: 'camping',
  irankiai: 'tools',
  tools: 'tools',
  hanza: 'hanseatic',
  hanseatic: 'hanseatic',
  visos: 'all',
  all: 'all',
  patarejas: 'patarejas',
  patarimas: 'patarimas',
};

interface GeneralShopViewProps {
  onExit: () => void;
  isGlobalMenuOpen?: boolean;
  subPath?: string[];
  onNavigateSubPath?: (segments: string[], options?: SubPathNavigateOptions) => void;
}

export const GeneralShopView: React.FC<GeneralShopViewProps> = ({
  onExit,
  isGlobalMenuOpen = false,
  subPath = [],
  onNavigateSubPath,
}) => {
  const [lastListMenu, setLastListMenu] = useState<GeneralShopMenuState>('root');
  const [searchQuery, setSearchQuery] = useState('');

  const [hoveredOption, setHoveredOption] = useState<string | null>('containers');
  const [showHotspotHints, setShowHotspotHints] = useState(true);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  const routeState = useMemo(() => {
    const first = subPath[0] ? normalizeSegment(subPath[0]) : '';
    const second = subPath[1];
    const third = subPath[2];

    if (!first) {
      return {
        dialogOpen: false,
        menu: 'root' as GeneralShopMenuState,
        selectedItem: null as GeneralShopItem | null,
        randomTipItem: null as GeneralShopItem | null,
      };
    }

    if (first === 'pirklys' || first === 'vykintas') {
      const secNorm = second ? normalizeSegment(second) : '';
      if (!secNorm) {
        return {
          dialogOpen: true,
          menu: 'root' as GeneralShopMenuState,
          selectedItem: null,
          randomTipItem: null,
        };
      }
      const matchedMenu = GENERAL_SLUG_TO_MENU[secNorm];
      if (matchedMenu === 'patarimas') {
        return {
          dialogOpen: true,
          menu: 'patarimas' as GeneralShopMenuState,
          selectedItem: null,
          randomTipItem:
            findBySlugOrId(GENERAL_SHOP_ITEMS, third) ?? GENERAL_SHOP_ITEMS[0] ?? null,
        };
      }
      if (matchedMenu) {
        return {
          dialogOpen: true,
          menu: matchedMenu,
          selectedItem: null,
          randomTipItem: null,
        };
      }
      const itemInNpc = findBySlugOrId(GENERAL_SHOP_ITEMS, second);
      if (itemInNpc) {
        return {
          dialogOpen: true,
          menu: itemInNpc.category as GeneralShopMenuState,
          selectedItem: itemInNpc,
          randomTipItem: null,
        };
      }
      return {
        dialogOpen: true,
        menu: 'root' as GeneralShopMenuState,
        selectedItem: null,
        randomTipItem: null,
      };
    }

    const directMenu = GENERAL_SLUG_TO_MENU[first];
    if (directMenu) {
      if (directMenu === 'patarimas') {
        return {
          dialogOpen: true,
          menu: 'patarimas' as GeneralShopMenuState,
          selectedItem: null,
          randomTipItem:
            findBySlugOrId(GENERAL_SHOP_ITEMS, second) ?? GENERAL_SHOP_ITEMS[0] ?? null,
        };
      }
      return {
        dialogOpen: true,
        menu: directMenu,
        selectedItem: null,
        randomTipItem: null,
      };
    }

    const itemSeg = first === 'preke' ? second : subPath[0];
    const matchedItem = findBySlugOrId(GENERAL_SHOP_ITEMS, itemSeg);
    if (matchedItem) {
      return {
        dialogOpen: true,
        menu:
          lastListMenu === 'all' || lastListMenu === 'patarejas'
            ? lastListMenu
            : (matchedItem.category as GeneralShopMenuState),
        selectedItem: matchedItem,
        randomTipItem: null,
      };
    }

    return {
      dialogOpen: false,
      menu: 'root' as GeneralShopMenuState,
      selectedItem: null,
      randomTipItem: null,
    };
  }, [subPath, lastListMenu]);

  const { dialogOpen, menu, selectedItem, randomTipItem } = routeState;

  const itemsByCategory = useMemo(() => {
    const grouped: Record<GeneralShopCategoryId, GeneralShopItem[]> = {
      containers: [],
      lighting: [],
      camping: [],
      tools: [],
      hanseatic: [],
    };
    for (const item of GENERAL_SHOP_ITEMS) {
      grouped[item.category].push(item);
    }
    return grouped;
  }, []);

  const categoryById = useMemo(() => {
    const map = new Map(GENERAL_SHOP_CATEGORIES.map((c) => [c.id, c]));
    return map;
  }, []);

  const itemsById = useMemo(
    () => new Map(GENERAL_SHOP_ITEMS.map((item) => [item.id, item])),
    []
  );

  const sceneHotspotItems = useMemo(
    () => GENERAL_SHOP_ITEMS.filter((item) => Boolean(item.sceneHotspot)),
    []
  );

  const activeCategory =
    menu !== 'root' && menu !== 'all' && menu !== 'patarejas' && menu !== 'patarimas'
      ? categoryById.get(menu) ?? null
      : null;

  const filteredItems = useMemo(() => {
    const base =
      menu === 'all'
        ? GENERAL_SHOP_ITEMS
        : activeCategory
        ? itemsByCategory[activeCategory.id]
        : [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.dndTerm.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.price.toLowerCase().includes(q)
    );
  }, [menu, activeCategory, itemsByCategory, searchQuery]);

  const setMenu = (nextMenu: GeneralShopMenuState) => {
    setLastListMenu(nextMenu);
    if (nextMenu === 'root') {
      onNavigateSubPath?.(['pirklys']);
    } else if (nextMenu === 'patarimas') {
      pickRandomTip();
    } else {
      onNavigateSubPath?.(['pirklys', GENERAL_MENU_TO_SLUG[nextMenu]]);
    }
  };

  const setSelectedItem = (item: GeneralShopItem | null) => {
    if (!item) {
      const backMenu: GeneralShopMenuState =
        menu === 'root' || menu === 'patarimas'
          ? selectedItem?.category ?? 'containers'
          : menu;
      setMenu(backMenu);
      return;
    }
    if (menu === 'all' || menu === 'patarejas') {
      setLastListMenu(menu);
    } else {
      setLastListMenu(item.category);
    }
    onNavigateSubPath?.([getItemSlug(item)]);
  };

  const openMerchantMenu = (initialMenu: GeneralShopMenuState = 'root') => {
    setSearchQuery('');
    setHoveredOption(initialMenu === 'root' ? 'containers' : null);
    setMenu(initialMenu);
  };

  const pickRandomTip = () => {
    const pool = GENERAL_SHOP_ITEMS;
    if (pool.length === 0) return;
    let next = pool[Math.floor(Math.random() * pool.length)];
    if (randomTipItem && pool.length > 1) {
      const filtered = pool.filter((item) => item.id !== randomTipItem.id);
      next = filtered[Math.floor(Math.random() * filtered.length)];
    }
    setLastListMenu('patarimas');
    onNavigateSubPath?.(['pirklys', 'patarimas', getItemSlug(next)]);
  };

  const handleDirectItemClick = (item: GeneralShopItem) => {
    setSearchQuery('');
    setLastListMenu(item.category);
    onNavigateSubPath?.([getItemSlug(item)]);
  };

  const closeDialog = () => {
    setLastListMenu('root');
    setSearchQuery('');
    onNavigateSubPath?.([]);
  };

  const anyDialogOpen = Boolean(isGlobalMenuOpen || dialogOpen);

  return (
    <PanoramicScene
      imageSrc={`${import.meta.env.BASE_URL}images/general-shop.jpg`}
      imageAlt="Svirnas — Pirklio klėtis"
      loadingTitle="Svirnas · Pirklio klėtis"
      loadingSubtitle="Atkeliamos klėties durys…"
      aspectRatio={1024 / 571}
      initialScrollRatio={0.55}
      vignetteBackground="radial-gradient(circle at center, transparent 56%, rgba(12, 10, 9, 0.7) 100%)"
      ambientLayer={<AmbientEffects scene="general_shop" />}
      renderHotspots={() => (
        <>
          {/* 1. MERCHANT (PIRKLYS) NPC HOTSPOT */}
          <a
            href={buildHash('general_shop', ['pirklys'])}
            draggable={false}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              openMerchantMenu('root');
            }}
            onMouseEnter={() =>
              setHoveredLabel(
                `${GENERAL_SHOP_MERCHANT.name} — Visos 51 prekė, 5 kategorijos ir patarimai`
              )
            }
            onMouseLeave={() => setHoveredLabel(null)}
            style={{
              left: `${GENERAL_SHOP_MERCHANT.hotspot.x}%`,
              top: `${GENERAL_SHOP_MERCHANT.hotspot.y}%`,
              width: `${GENERAL_SHOP_MERCHANT.hotspot.width}%`,
              height: `${GENERAL_SHOP_MERCHANT.hotspot.height}%`,
            }}
            aria-label={GENERAL_SHOP_MERCHANT.name}
            className="no-underline absolute z-20 rounded-2xl cursor-pointer transition-all duration-300 hover:bg-amber-400/15 hover:ring-2 hover:ring-amber-300/85 hover:shadow-[0_0_32px_rgba(251,191,36,0.5)] flex flex-col items-center justify-center gap-1.5 group"
          >
            {showHotspotHints && (
              <>
                <span className="w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-stone-950 shadow-[0_0_10px_rgba(251,191,36,0.95)] group-hover:scale-125 transition-transform shrink-0" />
                <span className="px-2.5 py-0.5 rounded-full bg-stone-950/90 border border-amber-400/85 text-amber-100 font-display text-[11px] md:text-xs font-bold whitespace-nowrap shadow-lg group-hover:scale-105 group-hover:bg-amber-900/95 group-hover:border-amber-300 transition-all">
                  {GENERAL_SHOP_MERCHANT.name}
                </span>
              </>
            )}
          </a>

          {/* 2. DIRECT DISPLAY ITEMS IN THE SVIRNAS */}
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
                href={buildHash('general_shop', [getItemSlug(item)])}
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
            <Store className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0" />
            <div className="min-w-0">
              <h1 className="font-display text-sm sm:text-base md:text-lg font-bold text-amber-200 leading-tight truncate">
                Svirnas — Pirklio klėtis
              </h1>
              <p className="text-[11px] sm:text-xs text-amber-400/80 leading-snug">
                <span className="hidden sm:inline">
                  Kalbėkitės su pirkliu Vykintu arba spauskite ant prekių klėtyje (51 prekė)
                </span>
                <span className="sm:hidden">
                  Slinkite svirną arba rinkitės veiksmą apačioje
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
          aria-label="Svirno veiksmai"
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
            onClick={() => openMerchantMenu('root')}
            className="inline-flex items-center justify-center gap-1 px-2 py-2 rounded-xl bg-amber-950/75 active:bg-amber-800/80 border border-amber-500/50 text-amber-100 font-display text-[11px] font-bold whitespace-nowrap"
          >
            <Store className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Pirklys</span>
          </button>
          <button
            type="button"
            onClick={() => openMerchantMenu('all')}
            className="inline-flex items-center justify-center gap-1 px-2 py-2 rounded-xl bg-emerald-950/75 active:bg-emerald-800/80 border border-emerald-500/50 text-emerald-100 font-display text-[11px] font-bold whitespace-nowrap"
          >
            <Package className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <span>Prekės</span>
          </button>
          <button
            type="button"
            onClick={() => openMerchantMenu('patarejas')}
            className="inline-flex items-center justify-center gap-1 px-2 py-2 rounded-xl bg-sky-950/75 active:bg-sky-800/80 border border-sky-400/50 text-sky-100 font-display text-[11px] font-bold whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-300 shrink-0" />
            <span>Patarėjas</span>
          </button>
        </nav>
      )}

      {/* MERCHANT DIALOGUE WINDOW (Prototype I Shield Design) */}
      {dialogOpen && (
        <ShieldDialogFrame
          titlePlaque={GENERAL_SHOP_MERCHANT.name}
          subtitlePlaque={GENERAL_SHOP_MERCHANT.role}
          onClose={closeDialog}
          position="bottom"
          maxWidthClass="max-w-5xl"
        >
          {/* ======================== ROOT MENU ======================== */}
          {menu === 'root' && !selectedItem && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center">
              <p className="md:hidden text-amber-100/90 italic text-xs sm:text-sm leading-snug pb-2 border-b border-amber-700/35">
                „{GENERAL_SHOP_MERCHANT.greeting}“
              </p>
              <div className="md:col-span-7 space-y-1 pl-1 md:pl-2">
                {GENERAL_SHOP_CATEGORIES.map((cat) => (
                  <ShieldOption
                    key={cat.id}
                    size="md"
                    label={`${cat.numberLabel}. ${cat.title}`}
                    rightBadge={`${itemsByCategory[cat.id].length} prek.`}
                    active={hoveredOption === cat.id}
                    onMouseEnter={() => setHoveredOption(cat.id)}
                    onClick={() => {
                      setSearchQuery('');
                      setMenu(cat.id);
                    }}
                  />
                ))}

                <div className="pt-1.5 mt-1.5 border-t border-stone-800/90 space-y-1">
                  <ShieldOption
                    size="md"
                    label="Visos prekės ir paieška (pilna lentelė)"
                    rightBadge={`${GENERAL_SHOP_ITEMS.length} prek.`}
                    active={hoveredOption === 'all'}
                    onMouseEnter={() => setHoveredOption('all')}
                    onClick={() => {
                      setSearchQuery('');
                      setMenu('all');
                    }}
                  />
                  <ShieldOption
                    size="md"
                    label="✦ Patarimas pagal tavo lygį ir klasę"
                    rightBadge="1–20 l."
                    active={hoveredOption === 'patarejas'}
                    onMouseEnter={() => setHoveredOption('patarejas')}
                    onClick={() => {
                      setSearchQuery('');
                      setMenu('patarejas');
                    }}
                  />
                  <ShieldOption
                    size="md"
                    label="Atsitiktinis pirklio patarimas"
                    active={hoveredOption === 'patarimas'}
                    onMouseEnter={() => setHoveredOption('patarimas')}
                    onClick={pickRandomTip}
                  />
                  <ShieldOption
                    size="md"
                    label="Nieko nereikia (Uždaryti)"
                    active={hoveredOption === 'close'}
                    onMouseEnter={() => setHoveredOption('close')}
                    onClick={closeDialog}
                    muted
                  />
                </div>
              </div>

              <div className="hidden md:block md:col-span-5 md:border-l border-amber-700/35 md:pl-6 space-y-3.5">
                <p className="text-amber-100/95 italic text-base md:text-lg leading-relaxed">
                  „{GENERAL_SHOP_MERCHANT.greeting}“
                </p>
                <div className="p-3 rounded bg-amber-950/35 border border-amber-600/40 text-xs sm:text-sm text-amber-200/90 leading-relaxed">
                  <span className="font-display uppercase tracking-wider text-amber-400 font-bold block mb-1 text-[11px]">
                    Pirklio klėtis (Svirnas)
                  </span>
                  Kainos nurodytos LDK XV a. monetomis (denarais, grašiais, auksinais ir sidabro
                  kapomis) su tiksliais D&amp;D 5e atitikmenimis. Paspauskite ant bet kurios prekės
                  norėdami pamatyti detalias taisykles.
                </div>
              </div>
            </div>
          )}

          {/* ======================== CATEGORY OR ALL ITEMS VIEW ======================== */}
          {(activeCategory || menu === 'all') && !selectedItem && (
            <div className="space-y-3.5">
              {/* Sticky Category Switcher, Search & Back Link */}
              <div className="sticky -top-7 sm:-top-8 z-20 -mx-4 sm:-mx-10 px-4 sm:px-10 pt-2.5 pb-2.5 bg-[#0e0b09]/95 backdrop-blur-md border-b border-stone-700/80 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full pb-0.5 sm:pb-0">
                    {GENERAL_SHOP_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setMenu(cat.id);
                          setSearchQuery('');
                        }}
                        className={`px-2.5 py-1 rounded font-display text-[11px] sm:text-xs uppercase tracking-wider font-bold whitespace-nowrap shrink-0 transition-colors ${
                          menu === cat.id
                            ? 'bg-amber-500/25 border border-[#fef08a] text-[#fef08a]'
                            : 'bg-black/35 border border-stone-700 text-stone-300 hover:text-amber-200'
                        }`}
                      >
                        {cat.numberLabel}. {cat.shortTitle} ({itemsByCategory[cat.id].length})
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setMenu('all')}
                      className={`px-2.5 py-1 rounded font-display text-[11px] sm:text-xs uppercase tracking-wider font-bold whitespace-nowrap shrink-0 transition-colors ${
                        menu === 'all'
                          ? 'bg-amber-500/25 border border-[#fef08a] text-[#fef08a]'
                          : 'bg-black/35 border border-stone-700 text-stone-300 hover:text-amber-200'
                      }`}
                    >
                      Visos ({GENERAL_SHOP_ITEMS.length})
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setMenu('root');
                    }}
                    className="text-sm text-[#fef08a] hover:underline font-serif italic shrink-0"
                  >
                    ‹ Atgal į pagrindinį meniu
                  </button>
                </div>

                {/* Search Input (stays sticky with category tabs) */}
                <div className="relative w-full sm:max-w-xs sm:ml-auto">
                  <Search className="w-3.5 h-3.5 text-amber-400/80 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Ieškoti (pvz., virvė, rope, spyna)..."
                    aria-label="Ieškoti prekės"
                    className="w-full pl-8 pr-8 py-1.5 rounded bg-black/65 border border-stone-700 focus:border-amber-400 text-xs sm:text-sm text-amber-100 placeholder:text-stone-500 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Išvalyti paiešką"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-amber-200"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Category Intro */}
              {activeCategory ? (
                <p className="text-xs sm:text-sm text-amber-100/85 italic leading-relaxed">
                  <strong className="not-italic font-display text-amber-300 mr-1.5">
                    {activeCategory.numberLabel}. {activeCategory.title}:
                  </strong>
                  {activeCategory.intro}
                </p>
              ) : (
                <p className="text-xs sm:text-sm text-amber-100/85 italic leading-relaxed">
                  Visas Svirno prekių sąrašas ({filteredItems.length} iš{' '}
                  {GENERAL_SHOP_ITEMS.length}). Paspauskite eilutę norėdami atverti prekės
                  aprašymą ir D&amp;D 5e taisykles.
                </p>
              )}

              {/* Item List or Full Table */}
              {filteredItems.length === 0 ? (
                <div className="p-6 text-center rounded bg-black/40 border border-stone-800 text-stone-400 text-sm italic">
                  Pagal užklausą „{searchQuery}“ prekių nerasta. Pabandykite kitą žodį arba
                  perjunkite į „Visos ({GENERAL_SHOP_ITEMS.length})“.
                </div>
              ) : menu === 'all' ? (
                <>
                  {/* Mobile Stacked Cards (zero horizontal clipping) */}
                  <div className="md:hidden divide-y divide-stone-800/85 rounded border border-stone-700/80 bg-black/40">
                    {filteredItems.map((item) => {
                      const cat = categoryById.get(item.category);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedItem(item)}
                          className="w-full text-left p-3 hover:bg-amber-900/25 active:bg-amber-900/35 transition-colors space-y-1 cursor-pointer"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-bold text-sm text-[#fef08a] leading-snug">
                              {item.name}
                            </span>
                            <span className="text-xs text-amber-200 font-display font-bold text-right shrink-0">
                              {item.price}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-xs">
                            <span className="text-stone-400 italic">{item.dndTerm}</span>
                            <span className="text-stone-300">
                              {cat ? cat.shortTitle : item.weight}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Desktop Table */}
                  <div className="hidden md:block overflow-x-auto rounded border border-stone-700/80 bg-black/40">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-stone-700 bg-amber-950/40 text-amber-300 font-display uppercase text-[11px] tracking-wider">
                          <th className="py-2 px-3">Prekė (XV a.)</th>
                          <th className="py-2 px-3">D&amp;D 5e terminas</th>
                          <th className="py-2 px-3 hidden lg:table-cell">Skyrius</th>
                          <th className="py-2 px-3 whitespace-nowrap">Kaina</th>
                          <th className="py-2 px-3 whitespace-nowrap hidden sm:table-cell">
                            Svoris
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-800/80">
                        {filteredItems.map((item) => {
                          const cat = categoryById.get(item.category);
                          return (
                            <tr
                              key={item.id}
                              onClick={() => setSelectedItem(item)}
                              className="hover:bg-amber-900/25 cursor-pointer transition-colors"
                            >
                              <td className="py-2 px-3 font-bold text-[#fef08a]">{item.name}</td>
                              <td className="py-2 px-3 text-stone-400 italic">{item.dndTerm}</td>
                              <td className="py-2 px-3 text-stone-300 hidden lg:table-cell">
                                {cat ? `${cat.numberLabel}. ${cat.shortTitle}` : ''}
                              </td>
                              <td className="py-2 px-3 text-amber-200 font-display font-bold whitespace-nowrap">
                                {item.price}
                              </td>
                              <td className="py-2 px-3 text-stone-300 whitespace-nowrap hidden sm:table-cell">
                                {item.weight}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-1 gap-y-0.5">
                  {filteredItems.map((item) => (
                    <ShieldOption
                      key={item.id}
                      size="md"
                      label={`${item.name} (${item.dndTerm})`}
                      rightBadge={item.price}
                      active={hoveredOption === item.id}
                      onMouseEnter={() => setHoveredOption(item.id)}
                      onClick={() => setSelectedItem(item)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ======================== LEVEL & CLASS ADVISOR ======================== */}
          {menu === 'patarejas' && !selectedItem && (
            <NpcAdvisorPanel
              idPrefix="general-shop-advisor"
              headerTitle="Pirklio Vykinto patarimas pagal tavo lygį ir klasę"
              onBack={() => setMenu('root')}
              classContextMode="general"
              getAdvice={getGeneralShopAdvice}
              itemsHeading="Rekomenduojamos žygio prekės Svirne (paspausk norėdamas peržiūrėti):"
              resolveItem={(entry) => {
                const item = itemsById.get(entry.itemId);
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

          {/* ======================== RANDOM MERCHANT TIP ======================== */}
          {menu === 'patarimas' && randomTipItem && !selectedItem && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700/80 pb-2">
                <span className="font-display text-sm uppercase tracking-widest text-amber-400 font-bold">
                  Pirklio patarimas • {randomTipItem.name} ({randomTipItem.price})
                </span>
                <button
                  type="button"
                  onClick={() => setMenu('root')}
                  className="text-sm text-[#fef08a] hover:underline font-serif italic"
                >
                  ‹ Atgal į pagrindinį meniu
                </button>
              </div>

              <p className="text-lg md:text-xl text-[#fef08a] italic leading-relaxed">
                {randomTipItem.shopkeeperComment}
              </p>
              <p className="text-sm md:text-base text-stone-300">
                <strong className="text-amber-300">Kada pravartu turėti:</strong>{' '}
                {randomTipItem.whenToUse}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-stone-800">
                <ShieldOption
                  size="md"
                  label="Kitas atsitiktinis patarimas"
                  active={hoveredOption === 'next-tip'}
                  onMouseEnter={() => setHoveredOption('next-tip')}
                  onClick={pickRandomTip}
                />
                <ShieldOption
                  size="md"
                  label="Žiūrėti prekės aprašymą"
                  active={hoveredOption === 'view-tip-item'}
                  onMouseEnter={() => setHoveredOption('view-tip-item')}
                  onClick={() => setSelectedItem(randomTipItem)}
                />
                <ShieldOption
                  size="md"
                  label="Atgal į meniu"
                  active={hoveredOption === 'back-root'}
                  onMouseEnter={() => setHoveredOption('back-root')}
                  onClick={() => setMenu('root')}
                  muted
                />
              </div>
            </div>
          )}

          {/* ======================== SELECTED ITEM DETAILS ======================== */}
          {selectedItem && (
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700 pb-2">
                <div className="space-y-0.5">
                  <div className="text-[11px] font-display uppercase tracking-wider text-amber-400/90 font-bold">
                    {(() => {
                      const cat = categoryById.get(selectedItem.category);
                      return cat ? `${cat.numberLabel}. ${cat.title}` : '';
                    })()}
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#fef08a]">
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
                  <span className="px-2.5 py-0.5 rounded bg-stone-900 border border-stone-600 text-stone-200 font-display text-xs font-bold">
                    Svoris: {selectedItem.weight}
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

              <p className="text-amber-200 italic text-base md:text-lg leading-relaxed">
                {selectedItem.shopkeeperComment}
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
                    D&amp;D 5e taisyklė ir savybės
                  </div>
                  <p className="text-amber-100/95 leading-relaxed">{selectedItem.mechanicalRule}</p>
                </div>
                <div className="p-3 rounded bg-black/40 border border-stone-700/80">
                  <div className="text-xs font-display uppercase text-amber-400 font-bold mb-1">
                    Vizualus aprašymas
                  </div>
                  <p className="text-stone-200 leading-relaxed">
                    {selectedItem.visualDescription}
                  </p>
                </div>
                <div className="p-3 rounded bg-black/40 border border-stone-700/80">
                  <div className="text-xs font-display uppercase text-amber-400 font-bold mb-1">
                    Kada ir kam geriausia naudoti
                  </div>
                  <p className="text-stone-200 leading-relaxed">{selectedItem.whenToUse}</p>
                </div>
              </div>
            </div>
          )}
        </ShieldDialogFrame>
      )}

      {/* Desktop Bottom middle 3/7ths Exit Zone — only appears when all menus/dialogs are closed */}
      <ExitZone onExit={onExit} disabled={anyDialogOpen} />
    </PanoramicScene>
  );
};
