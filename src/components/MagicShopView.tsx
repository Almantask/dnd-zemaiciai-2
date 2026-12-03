import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Eye,
  FlaskConical,
  Package,
  Search,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import { MagicShopCategoryId, MagicShopItem } from '../types';
import {
  MAGIC_SHOP_CATEGORIES,
  MAGIC_SHOP_CRAFTING_RULES,
  MAGIC_SHOP_ITEMS,
  MAGIC_SHOP_MERCHANT,
  MAGIC_SHOP_SERVICES,
} from '../data/magicShopData';
import { AmbientEffects } from './AmbientEffects';
import { PanoramicScene } from './PanoramicScene';
import { ExitZone } from './ExitZone';
import { ShieldDialogFrame, ShieldOption } from './DialoguePrototypes';
import { NpcAdvisorPanel } from './NpcAdvisorPanel';
import { getMagicShopAdvice } from '../data/magicShopAdvisorData';
import {
  buildHash,
  findBySlugOrId,
  getItemSlug,
  isModifiedClick,
  normalizeSegment,
} from '../utils/routing';
import type { SubPathNavigateOptions } from '../App';

type MagicShopMenuState =
  | 'root'
  | MagicShopCategoryId
  | 'all'
  | 'paslaugos'
  | 'patarejas'
  | 'patarimas';

const MAGIC_MENU_TO_SLUG: Record<Exclude<MagicShopMenuState, 'root'>, string> = {
  healing: 'gydymas',
  alchemy: 'alchemija',
  poisons: 'nuodai',
  tools: 'irankiai',
  focuses: 'fokusai',
  books: 'knygos',
  components: 'komponentai',
  scrolls: 'ritiniai',
  common_magic: 'magiski-daiktai',
  jewelry: 'papuosalai',
  magic_jewelry: 'magiski-papuosalai',
  all: 'visos',
  paslaugos: 'paslaugos',
  patarejas: 'patarejas',
  patarimas: 'patarimas',
};

const MAGIC_SLUG_TO_MENU: Record<string, MagicShopMenuState> = {
  gydymas: 'healing',
  healing: 'healing',
  alchemija: 'alchemy',
  alchemy: 'alchemy',
  nuodai: 'poisons',
  poisons: 'poisons',
  irankiai: 'tools',
  tools: 'tools',
  fokusai: 'focuses',
  focuses: 'focuses',
  knygos: 'books',
  books: 'books',
  komponentai: 'components',
  components: 'components',
  ritiniai: 'scrolls',
  scrolls: 'scrolls',
  'magiski-daiktai': 'common_magic',
  common_magic: 'common_magic',
  'common-magic': 'common_magic',
  papuosalai: 'jewelry',
  jewelry: 'jewelry',
  'magiski-papuosalai': 'magic_jewelry',
  magic_jewelry: 'magic_jewelry',
  'magic-jewelry': 'magic_jewelry',
  visos: 'all',
  all: 'all',
  paslaugos: 'paslaugos',
  patarejas: 'patarejas',
  patarimas: 'patarimas',
};

interface MagicShopViewProps {
  onExit: () => void;
  isGlobalMenuOpen?: boolean;
  subPath?: string[];
  onNavigateSubPath?: (segments: string[], options?: SubPathNavigateOptions) => void;
}

export const MagicShopView: React.FC<MagicShopViewProps> = ({
  onExit,
  isGlobalMenuOpen = false,
  subPath = [],
  onNavigateSubPath,
}) => {
  const [lastListMenu, setLastListMenu] = useState<MagicShopMenuState>('root');
  const [searchQuery, setSearchQuery] = useState('');

  const [hoveredOption, setHoveredOption] = useState<string | null>('healing');
  const [showHotspotHints, setShowHotspotHints] = useState(true);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  const routeState = useMemo(() => {
    const first = subPath[0] ? normalizeSegment(subPath[0]) : '';
    const second = subPath[1];
    const third = subPath[2];

    if (!first) {
      return {
        dialogOpen: false,
        menu: 'root' as MagicShopMenuState,
        selectedItem: null as MagicShopItem | null,
        randomTipItem: null as MagicShopItem | null,
      };
    }

    if (first === 'ziniuonis' || first === 'gedvydas' || first === 'zynys') {
      const secNorm = second ? normalizeSegment(second) : '';
      if (!secNorm) {
        return {
          dialogOpen: true,
          menu: 'root' as MagicShopMenuState,
          selectedItem: null,
          randomTipItem: null,
        };
      }
      const matchedMenu = MAGIC_SLUG_TO_MENU[secNorm];
      if (matchedMenu === 'patarimas') {
        return {
          dialogOpen: true,
          menu: 'patarimas' as MagicShopMenuState,
          selectedItem: null,
          randomTipItem: findBySlugOrId(MAGIC_SHOP_ITEMS, third) ?? MAGIC_SHOP_ITEMS[0] ?? null,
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
      const itemInNpc = findBySlugOrId(MAGIC_SHOP_ITEMS, second);
      if (itemInNpc) {
        return {
          dialogOpen: true,
          menu: itemInNpc.category as MagicShopMenuState,
          selectedItem: itemInNpc,
          randomTipItem: null,
        };
      }
      return {
        dialogOpen: true,
        menu: 'root' as MagicShopMenuState,
        selectedItem: null,
        randomTipItem: null,
      };
    }

    const directMenu = MAGIC_SLUG_TO_MENU[first];
    if (directMenu) {
      if (directMenu === 'patarimas') {
        return {
          dialogOpen: true,
          menu: 'patarimas' as MagicShopMenuState,
          selectedItem: null,
          randomTipItem: findBySlugOrId(MAGIC_SHOP_ITEMS, second) ?? MAGIC_SHOP_ITEMS[0] ?? null,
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
    const matchedItem = findBySlugOrId(MAGIC_SHOP_ITEMS, itemSeg);
    if (matchedItem) {
      return {
        dialogOpen: true,
        menu:
          lastListMenu === 'all' || lastListMenu === 'patarejas'
            ? lastListMenu
            : (matchedItem.category as MagicShopMenuState),
        selectedItem: matchedItem,
        randomTipItem: null,
      };
    }

    return {
      dialogOpen: false,
      menu: 'root' as MagicShopMenuState,
      selectedItem: null,
      randomTipItem: null,
    };
  }, [subPath, lastListMenu]);

  const { dialogOpen, menu, selectedItem, randomTipItem } = routeState;

  const itemsByCategory = useMemo(() => {
    const grouped: Record<MagicShopCategoryId, MagicShopItem[]> = {
      healing: [],
      alchemy: [],
      poisons: [],
      tools: [],
      focuses: [],
      books: [],
      components: [],
      scrolls: [],
      common_magic: [],
      jewelry: [],
      magic_jewelry: [],
    };
    for (const item of MAGIC_SHOP_ITEMS) {
      grouped[item.category].push(item);
    }
    return grouped;
  }, []);

  const categoryById = useMemo(
    () => new Map(MAGIC_SHOP_CATEGORIES.map((c) => [c.id, c])),
    []
  );

  const itemsById = useMemo(
    () => new Map(MAGIC_SHOP_ITEMS.map((item) => [item.id, item])),
    []
  );

  const sceneHotspotItems = useMemo(
    () => MAGIC_SHOP_ITEMS.filter((item) => Boolean(item.sceneHotspot)),
    []
  );

  const activeCategory =
    menu !== 'root' &&
    menu !== 'all' &&
    menu !== 'paslaugos' &&
    menu !== 'patarejas' &&
    menu !== 'patarimas'
      ? categoryById.get(menu) ?? null
      : null;

  const filteredItems = useMemo(() => {
    const base =
      menu === 'all'
        ? MAGIC_SHOP_ITEMS
        : activeCategory
        ? itemsByCategory[activeCategory.id]
        : [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.dndTerm.toLowerCase().includes(q) ||
        (item.subGroup && item.subGroup.toLowerCase().includes(q)) ||
        (item.metaBadge && item.metaBadge.toLowerCase().includes(q)) ||
        item.description.toLowerCase().includes(q) ||
        item.mechanicalRule.toLowerCase().includes(q) ||
        item.price.toLowerCase().includes(q)
    );
  }, [menu, activeCategory, itemsByCategory, searchQuery]);

  // Group category items by subGroup (e.g. Jewelry: Žiedai, Apyrankės, Auskarai, Pakabukai)
  const groupedCategoryItems = useMemo(() => {
    if (!activeCategory) return [];
    const hasSubGroups = filteredItems.some((item) => Boolean(item.subGroup));
    if (!hasSubGroups) {
      return [{ groupTitle: null as string | null, items: filteredItems }];
    }
    const groups: { groupTitle: string | null; items: MagicShopItem[] }[] = [];
    const indexByTitle = new Map<string, number>();
    for (const item of filteredItems) {
      const title = item.subGroup || 'Kita';
      const idx = indexByTitle.get(title);
      if (idx === undefined) {
        indexByTitle.set(title, groups.length);
        groups.push({ groupTitle: title, items: [item] });
      } else {
        groups[idx].items.push(item);
      }
    }
    return groups;
  }, [activeCategory, filteredItems]);

  const setMenu = (nextMenu: MagicShopMenuState) => {
    setLastListMenu(nextMenu);
    if (nextMenu === 'root') {
      onNavigateSubPath?.(['ziniuonis']);
    } else if (nextMenu === 'patarimas') {
      pickRandomTip();
    } else {
      onNavigateSubPath?.(['ziniuonis', MAGIC_MENU_TO_SLUG[nextMenu]]);
    }
  };

  const setSelectedItem = (item: MagicShopItem | null) => {
    if (!item) {
      const backMenu: MagicShopMenuState =
        menu === 'root' || menu === 'patarimas' || menu === 'paslaugos'
          ? selectedItem?.category ?? 'healing'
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

  const openMerchantMenu = (initialMenu: MagicShopMenuState = 'root') => {
    setSearchQuery('');
    setHoveredOption(initialMenu === 'root' ? 'healing' : null);
    setMenu(initialMenu);
  };

  const pickRandomTip = () => {
    const pool = MAGIC_SHOP_ITEMS;
    if (pool.length === 0) return;
    let next = pool[Math.floor(Math.random() * pool.length)];
    if (randomTipItem && pool.length > 1) {
      const filtered = pool.filter((item) => item.id !== randomTipItem.id);
      next = filtered[Math.floor(Math.random() * filtered.length)];
    }
    setLastListMenu('patarimas');
    onNavigateSubPath?.(['ziniuonis', 'patarimas', getItemSlug(next)]);
  };

  const handleDirectItemClick = (item: MagicShopItem) => {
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
      imageSrc={`${import.meta.env.BASE_URL}images/magic-shop.jpg`}
      imageAlt="Magijos ir žolelių parduotuvė"
      loadingTitle="Magijos krautuvė"
      loadingSubtitle="Bunda senieji burtai…"
      aspectRatio={1024 / 571}
      initialScrollRatio={0.5}
      vignetteBackground="radial-gradient(circle at center, transparent 54%, rgba(12, 10, 14, 0.74) 100%)"
      ambientLayer={<AmbientEffects scene="magic_shop" />}
      renderHotspots={() => (
        <>
          {/* 1. SHOPKEEPER (ŽINIUONIS GEDVYDAS) NPC HOTSPOT */}
          <a
            href={buildHash('magic_shop', ['ziniuonis'])}
            draggable={false}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              openMerchantMenu('root');
            }}
            onMouseEnter={() =>
              setHoveredLabel(
                `${MAGIC_SHOP_MERCHANT.name} — Visos ${MAGIC_SHOP_ITEMS.length} prekės, 11 skyrių, paslaugos ir taisyklės`
              )
            }
            onMouseLeave={() => setHoveredLabel(null)}
            style={{
              left: `${MAGIC_SHOP_MERCHANT.hotspot.x}%`,
              top: `${MAGIC_SHOP_MERCHANT.hotspot.y}%`,
              width: `${MAGIC_SHOP_MERCHANT.hotspot.width}%`,
              height: `${MAGIC_SHOP_MERCHANT.hotspot.height}%`,
            }}
            aria-label={MAGIC_SHOP_MERCHANT.name}
            className="no-underline absolute z-20 hover:z-30 rounded-2xl cursor-pointer transition-all duration-300 hover:bg-amber-400/15 hover:ring-2 hover:ring-amber-300/90 hover:shadow-[0_0_32px_rgba(251,191,36,0.55)] flex flex-col items-center justify-start pt-1.5 gap-1 group"
          >
            {showHotspotHints && (
              <>
                <span className="w-3.5 h-3.5 rounded-full bg-amber-300 border-2 border-stone-950 shadow-[0_0_12px_rgba(251,191,36,0.95)] group-hover:scale-125 transition-transform shrink-0" />
                <span className="px-2.5 py-0.5 rounded-full bg-amber-950/95 border border-amber-300/90 text-amber-50 font-display text-[11px] md:text-xs font-bold whitespace-nowrap shadow-lg group-hover:scale-105 group-hover:bg-amber-800/95 transition-all">
                  {MAGIC_SHOP_MERCHANT.name}
                </span>
              </>
            )}
          </a>

          {/* 2. DIRECT CLICKABLE WARES ON SHELVES & COUNTER */}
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
                href={buildHash('magic_shop', [getItemSlug(item)])}
                draggable={false}
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  handleDirectItemClick(item);
                }}
                onMouseEnter={() =>
                  setHoveredLabel(
                    `${item.name} (${item.dndTerm}) — ${item.price}${
                      item.metaBadge ? ` · ${item.metaBadge}` : ''
                    }`
                  )
                }
                onMouseLeave={() => setHoveredLabel(null)}
                style={{
                  left: `${hotspot.x}%`,
                  top: `${hotspot.y}%`,
                  width: `${hotspot.width}%`,
                  height: `${hotspot.height}%`,
                }}
                aria-label={item.name}
                className={`no-underline absolute z-20 hover:z-30 rounded-xl cursor-pointer transition-all duration-200 hover:bg-amber-300/20 hover:ring-2 hover:ring-amber-300 hover:shadow-[0_0_22px_rgba(251,191,36,0.55)] flex ${
                  hotspot.labelAbove ? 'flex-col-reverse' : 'flex-col'
                } ${alignClass} ${justifyClass} gap-0.5 group`}
              >
                {showHotspotHints && (
                  <>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 border-2 border-stone-950 shadow-[0_0_8px_rgba(251,191,36,0.95)] group-hover:scale-125 transition-transform shrink-0" />
                    <span className="px-1.5 py-0.5 rounded-full bg-stone-950/88 border border-amber-400/70 text-amber-100 font-display text-[9.5px] sm:text-[10.5px] font-bold leading-tight whitespace-nowrap shadow-md group-hover:scale-105 group-hover:bg-amber-900/95 group-hover:border-amber-300 transition-all">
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
            <FlaskConical className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0" />
            <div className="min-w-0">
              <h1 className="font-display text-sm sm:text-base md:text-lg font-bold text-amber-200 leading-tight truncate">
                {MAGIC_SHOP_MERCHANT.shopName}
              </h1>
              <p className="text-[11px] sm:text-xs text-amber-400/80 leading-snug">
                <span className="hidden sm:inline">
                  Kalbėkitės su žiniuoniu Gedvydu arba spauskite ant prekių (
                  {MAGIC_SHOP_ITEMS.length} prek.)
                </span>
                <span className="sm:hidden">
                  Slinkite krautuvę arba rinkitės veiksmą apačioje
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
          aria-label="Magijos parduotuvės veiksmai"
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
            <Wand2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Žynys</span>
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
            onClick={() => openMerchantMenu('paslaugos')}
            className="inline-flex items-center justify-center gap-1 px-2 py-2 rounded-xl bg-sky-950/75 active:bg-sky-800/80 border border-sky-400/50 text-sky-100 font-display text-[11px] font-bold whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5 text-sky-300 shrink-0" />
            <span>Paslaugos</span>
          </button>
        </nav>
      )}

      {/* MERCHANT DIALOGUE WINDOW (Prototype I Shield Design) */}
      {dialogOpen && (
        <ShieldDialogFrame
          titlePlaque={MAGIC_SHOP_MERCHANT.name}
          subtitlePlaque={MAGIC_SHOP_MERCHANT.role}
          onClose={closeDialog}
          position="bottom"
          maxWidthClass="max-w-5xl"
        >
          {/* ======================== ROOT MENU ======================== */}
          {menu === 'root' && !selectedItem && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-start">
              <p className="lg:hidden text-amber-100/90 italic text-xs sm:text-sm leading-snug pb-2 border-b border-amber-700/35">
                „{MAGIC_SHOP_MERCHANT.greeting}“
              </p>
              <div className="lg:col-span-8 space-y-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5 pl-1">
                  {MAGIC_SHOP_CATEGORIES.map((cat) => (
                    <ShieldOption
                      key={cat.id}
                      size="sm"
                      label={`${cat.numberLabel}. ${cat.shortTitle}`}
                      rightBadge={`${itemsByCategory[cat.id].length}`}
                      active={hoveredOption === cat.id}
                      onMouseEnter={() => setHoveredOption(cat.id)}
                      onClick={() => {
                        setSearchQuery('');
                        setMenu(cat.id);
                      }}
                    />
                  ))}
                </div>

                <div className="pt-2 mt-2 border-t border-stone-800/90 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5 pl-1">
                  <ShieldOption
                    size="sm"
                    label="Visos prekės ir paieška"
                    rightBadge={`${MAGIC_SHOP_ITEMS.length} prek.`}
                    active={hoveredOption === 'all'}
                    onMouseEnter={() => setHoveredOption('all')}
                    onClick={() => {
                      setSearchQuery('');
                      setMenu('all');
                    }}
                  />
                  <ShieldOption
                    size="sm"
                    label="Žynio paslaugos ir gaminimas"
                    rightBadge="XGtE / 5e"
                    active={hoveredOption === 'paslaugos'}
                    onMouseEnter={() => setHoveredOption('paslaugos')}
                    onClick={() => {
                      setSearchQuery('');
                      setMenu('paslaugos');
                    }}
                  />
                  <ShieldOption
                    size="sm"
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
                    size="sm"
                    label="Atsitiktinis žynio patarimas"
                    active={hoveredOption === 'patarimas'}
                    onMouseEnter={() => setHoveredOption('patarimas')}
                    onClick={pickRandomTip}
                  />
                  <ShieldOption
                    size="sm"
                    label="Nieko nereikia (Uždaryti)"
                    active={hoveredOption === 'close'}
                    onMouseEnter={() => setHoveredOption('close')}
                    onClick={closeDialog}
                    muted
                  />
                </div>
              </div>

              <div className="hidden lg:block lg:col-span-4 lg:border-l border-amber-700/35 lg:pl-5 space-y-3">
                <p className="text-amber-100/95 italic text-sm sm:text-base leading-relaxed">
                  „{MAGIC_SHOP_MERCHANT.greeting}“
                </p>
                <div className="p-3 rounded bg-amber-950/35 border border-amber-600/40 text-xs text-amber-200/90 leading-relaxed">
                  <span className="font-display uppercase tracking-wider text-amber-400 font-bold block mb-1 text-[11px]">
                    XV a. Baltų žiniuonio krautuvė
                  </span>
                  {hoveredOption && categoryById.has(hoveredOption as MagicShopCategoryId) ? (
                    <>
                      <strong className="text-[#fef08a] block mb-0.5">
                        {categoryById.get(hoveredOption as MagicShopCategoryId)?.title}
                      </strong>
                      {categoryById.get(hoveredOption as MagicShopCategoryId)?.intro}
                    </>
                  ) : (
                    <>
                      Kainos nurodytos LDK XV a. monetomis ir D&amp;D 5e atitikmenimis.
                      Spauskite bet kurį skyrių arba prekę, kad pamatytumėte tikslias taisykles
                      ir kultūrinį aprašymą.
                    </>
                  )}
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
                    {MAGIC_SHOP_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setMenu(cat.id);
                          setSearchQuery('');
                        }}
                        className={`px-2 py-1 rounded font-display text-[10.5px] sm:text-[11px] uppercase tracking-wider font-bold whitespace-nowrap shrink-0 transition-colors ${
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
                      className={`px-2 py-1 rounded font-display text-[10.5px] sm:text-[11px] uppercase tracking-wider font-bold whitespace-nowrap shrink-0 transition-colors ${
                        menu === 'all'
                          ? 'bg-amber-500/25 border border-[#fef08a] text-[#fef08a]'
                          : 'bg-black/35 border border-stone-700 text-stone-300 hover:text-amber-200'
                      }`}
                    >
                      Visos ({MAGIC_SHOP_ITEMS.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setMenu('paslaugos');
                      }}
                      className="px-2 py-1 rounded font-display text-[10.5px] sm:text-[11px] uppercase tracking-wider font-bold whitespace-nowrap shrink-0 transition-colors bg-sky-950/50 border border-sky-500/45 text-sky-200 hover:text-sky-100"
                    >
                      Paslaugos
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
                    placeholder="Ieškoti (pvz., midus, nuodas, ring)..."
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
                  Visas Magijos ir žolelių parduotuvės sąrašas ({filteredItems.length} iš{' '}
                  {MAGIC_SHOP_ITEMS.length}). Paspauskite bet kurią prekę norėdami atverti detales
                  ir D&amp;D 5e mechaniką.
                </p>
              )}

              {/* Optional DM Note (e.g. Poison 4 types) */}
              {activeCategory?.dmNote && (
                <div className="p-2.5 rounded bg-purple-950/35 border border-purple-400/35 text-xs text-purple-100/90 leading-relaxed">
                  <span className="font-display uppercase tracking-wider text-purple-300 font-bold mr-1.5">
                    Pastaba DM’ui:
                  </span>
                  {activeCategory.dmNote}
                </div>
              )}

              {/* Item List or Full Table */}
              {filteredItems.length === 0 ? (
                <div className="p-6 text-center rounded bg-black/40 border border-stone-800 text-stone-400 text-sm italic">
                  Pagal užklausą „{searchQuery}“ prekių nerasta. Pabandykite kitą žodį arba
                  perjunkite į „Visos ({MAGIC_SHOP_ITEMS.length})“.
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
                              {item.metaBadge || (cat ? cat.shortTitle : '')}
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
                          <th className="py-2 px-3">Oficialus 5e terminas</th>
                          <th className="py-2 px-3 hidden lg:table-cell">Skyrius</th>
                          <th className="py-2 px-3 whitespace-nowrap">Kaina</th>
                          <th className="py-2 px-3 whitespace-nowrap hidden sm:table-cell">
                            Savybė / Retumas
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
                                {item.metaBadge || '—'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  {groupedCategoryItems.map((group) => (
                    <div key={group.groupTitle ?? 'default'} className="space-y-0.5">
                      {group.groupTitle && (
                        <div className="pt-1 pb-1 border-b border-amber-800/40 font-display text-xs uppercase tracking-widest text-amber-400 font-bold">
                          {group.groupTitle} ({group.items.length})
                        </div>
                      )}
                      {group.items.map((item) => (
                        <ShieldOption
                          key={item.id}
                          size="md"
                          label={`${item.name} (${item.dndTerm})`}
                          rightBadge={
                            item.metaBadge
                              ? `${item.metaBadge} · ${item.price}`
                              : item.price
                          }
                          active={hoveredOption === item.id}
                          onMouseEnter={() => setHoveredOption(item.id)}
                          onClick={() => setSelectedItem(item)}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ======================== LEVEL & CLASS ADVISOR ======================== */}
          {menu === 'patarejas' && !selectedItem && (
            <NpcAdvisorPanel
              idPrefix="magic-shop-advisor"
              headerTitle="Žiniuonio Gedvydo patarimas pagal tavo lygį ir klasę"
              onBack={() => setMenu('root')}
              classContextMode="magic"
              getAdvice={getMagicShopAdvice}
              itemsHeading="Rekomenduojamos prekės pas Žiniuonį Gedvydą (paspausk norėdamas peržiūrėti):"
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

          {/* ======================== SERVICES & CRAFTING RULES ======================== */}
          {menu === 'paslaugos' && !selectedItem && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700/80 pb-2.5">
                <span className="font-display text-sm uppercase tracking-widest text-amber-400 font-bold">
                  Žynio burtų paslaugos ir gaminimo taisyklės (5e / XGtE / DMG)
                </span>
                <button
                  type="button"
                  onClick={() => setMenu('root')}
                  className="text-sm text-[#fef08a] hover:underline font-serif italic"
                >
                  ‹ Atgal į pagrindinį meniu
                </button>
              </div>

              {/* Spellcasting Services */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-display uppercase tracking-wider text-sky-300 font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Žynio arba Astrologo teikiamos burtų paslaugos (Spellcasting Services)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {MAGIC_SHOP_SERVICES.map((svc) => (
                    <div
                      key={svc.id}
                      className="p-3 rounded bg-black/45 border border-stone-700/80 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h4 className="font-display text-sm font-bold text-[#fef08a]">
                            {svc.title}
                          </h4>
                          <span className="text-xs text-stone-400 italic">{svc.dndTerm}</span>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-amber-950/90 border border-amber-500/70 text-amber-200 font-display text-[11px] font-bold whitespace-nowrap">
                          {svc.price}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                        {svc.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Crafting & Harvesting Rules */}
              <div className="space-y-2.5 pt-2 border-t border-stone-800">
                <div className="flex items-center gap-2 text-xs font-display uppercase tracking-wider text-emerald-300 font-bold">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Oficialios gaminimo ir nuodų išgavimo taisyklės (XGtE ir DMG)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {MAGIC_SHOP_CRAFTING_RULES.map((rule) => (
                    <div
                      key={rule.id}
                      className="p-3 rounded bg-black/45 border border-emerald-900/60 space-y-1.5"
                    >
                      <div>
                        <h4 className="font-display text-sm font-bold text-emerald-200">
                          {rule.title}
                        </h4>
                        <div className="text-[11px] text-amber-400/90 font-display tracking-wide">
                          {rule.dndReference}
                        </div>
                      </div>
                      <div className="text-xs font-semibold text-amber-100/95 bg-amber-950/35 border border-amber-700/30 rounded px-2 py-1">
                        {rule.summary}
                      </div>
                      <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                        {rule.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ======================== RANDOM MERCHANT TIP ======================== */}
          {menu === 'patarimas' && randomTipItem && !selectedItem && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700/80 pb-2">
                <span className="font-display text-sm uppercase tracking-widest text-amber-400 font-bold">
                  Žiniuonio patarimas • {randomTipItem.name} ({randomTipItem.price})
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
                      const base = cat ? `${cat.numberLabel}. ${cat.title}` : '';
                      return selectedItem.subGroup
                        ? `${base} · ${selectedItem.subGroup}`
                        : base;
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
                  {selectedItem.metaBadge && (
                    <span className="px-2.5 py-0.5 rounded bg-stone-900 border border-stone-600 text-stone-200 font-display text-xs font-bold">
                      {selectedItem.metaBadge}
                    </span>
                  )}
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
                    D&amp;D 5e mechanika ir taisyklės
                  </div>
                  <p className="text-amber-100/95 leading-relaxed">
                    {selectedItem.mechanicalRule}
                  </p>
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
