import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Eye,
  Flame,
  Hammer,
  Package,
  Plus,
  Search,
  Shield,
  Sparkles,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import { ArmorPartSlot, SmithyCategoryId, SmithyItem } from '../types';
import {
  SMITHY_CATEGORIES,
  SMITHY_ITEMS,
  SMITHY_MERCHANT,
  SMITHY_RULES,
  SMITHY_SERVICES,
} from '../data/smithyData';
import {
  ARMOR_PART_SLOTS,
  formatSmithyCopperPrice,
} from '../data/smithyArmorPartsData';
import { AmbientEffects } from './AmbientEffects';
import { PanoramicScene } from './PanoramicScene';
import { ExitZone } from './ExitZone';
import { ShieldDialogFrame, ShieldOption } from './DialoguePrototypes';
import { NpcAdvisorPanel } from './NpcAdvisorPanel';
import { getSmithyAdvice } from '../data/smithyAdvisorData';
import {
  buildHash,
  findBySlugOrId,
  getItemSlug,
  isModifiedClick,
  normalizeSegment,
} from '../utils/routing';
import type { SubPathNavigateOptions } from '../App';

type SmithyMenuState =
  | 'root'
  | SmithyCategoryId
  | 'all'
  | 'paslaugos'
  | 'patarejas'
  | 'patarimas';

const SMITHY_MENU_TO_SLUG: Record<Exclude<SmithyMenuState, 'root'>, string> = {
  armor: 'sarvai',
  armor_parts: 'sarvu-dalys',
  simple_melee: 'paprasti-ginklai',
  martial_melee: 'kovos-ginklai',
  ranged: 'nuotoliniai',
  magic_weapons: 'magiski-ginklai',
  all: 'visos',
  paslaugos: 'paslaugos',
  patarejas: 'patarejas',
  patarimas: 'patarimas',
};

const SMITHY_SLUG_TO_MENU: Record<string, SmithyMenuState> = {
  sarvai: 'armor',
  armor: 'armor',
  'sarvu-dalys': 'armor_parts',
  armor_parts: 'armor_parts',
  'armor-parts': 'armor_parts',
  'paprasti-ginklai': 'simple_melee',
  simple_melee: 'simple_melee',
  'simple-melee': 'simple_melee',
  'kovos-ginklai': 'martial_melee',
  martial_melee: 'martial_melee',
  'martial-melee': 'martial_melee',
  nuotoliniai: 'ranged',
  ranged: 'ranged',
  'magiski-ginklai': 'magic_weapons',
  magic_weapons: 'magic_weapons',
  'magic-weapons': 'magic_weapons',
  visos: 'all',
  all: 'all',
  paslaugos: 'paslaugos',
  patarejas: 'patarejas',
  patarimas: 'patarimas',
};

interface SmithyViewProps {
  onExit: () => void;
  isGlobalMenuOpen?: boolean;
  subPath?: string[];
  onNavigateSubPath?: (segments: string[], options?: SubPathNavigateOptions) => void;
}

function getHotspotStyleClasses(glowColor?: 'amber' | 'cyan' | 'orange' | 'emerald') {
  switch (glowColor) {
    case 'cyan':
      return {
        box: 'hover:bg-cyan-300/20 hover:ring-2 hover:ring-cyan-300 hover:shadow-[0_0_26px_rgba(34,211,238,0.65)]',
        dot: 'bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.95)]',
        badge:
          'bg-slate-950/90 border-cyan-400/80 text-cyan-100 group-hover:bg-cyan-950/95 group-hover:border-cyan-200',
      };
    case 'orange':
      return {
        box: 'hover:bg-orange-400/20 hover:ring-2 hover:ring-orange-300 hover:shadow-[0_0_28px_rgba(251,146,60,0.7)]',
        dot: 'bg-orange-400 shadow-[0_0_10px_rgba(251,146,60,0.95)]',
        badge:
          'bg-stone-950/90 border-orange-400/85 text-orange-100 group-hover:bg-orange-950/95 group-hover:border-orange-200',
      };
    case 'emerald':
      return {
        box: 'hover:bg-emerald-300/20 hover:ring-2 hover:ring-emerald-300 hover:shadow-[0_0_26px_rgba(52,211,153,0.65)]',
        dot: 'bg-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.95)]',
        badge:
          'bg-stone-950/90 border-emerald-400/80 text-emerald-100 group-hover:bg-emerald-950/95 group-hover:border-emerald-200',
      };
    default:
      return {
        box: 'hover:bg-amber-300/20 hover:ring-2 hover:ring-amber-300 hover:shadow-[0_0_22px_rgba(251,191,36,0.55)]',
        dot: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.95)]',
        badge:
          'bg-stone-950/88 border-amber-400/70 text-amber-100 group-hover:bg-amber-900/95 group-hover:border-amber-300',
      };
  }
}

export const SmithyView: React.FC<SmithyViewProps> = ({
  onExit,
  isGlobalMenuOpen = false,
  subPath = [],
  onNavigateSubPath,
}) => {
  const [lastListMenu, setLastListMenu] = useState<SmithyMenuState>('root');
  const [searchQuery, setSearchQuery] = useState('');

  const [hoveredOption, setHoveredOption] = useState<string | null>('armor');
  const [showHotspotHints, setShowHotspotHints] = useState(true);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  const routeState = useMemo(() => {
    const first = subPath[0] ? normalizeSegment(subPath[0]) : '';
    const second = subPath[1];
    const third = subPath[2];

    if (!first) {
      return {
        dialogOpen: false,
        menu: 'root' as SmithyMenuState,
        selectedItem: null as SmithyItem | null,
        randomTipItem: null as SmithyItem | null,
      };
    }

    if (first === 'kalvis' || first === 'tautvilas') {
      const secNorm = second ? normalizeSegment(second) : '';
      if (!secNorm) {
        return {
          dialogOpen: true,
          menu: 'root' as SmithyMenuState,
          selectedItem: null,
          randomTipItem: null,
        };
      }
      const matchedMenu = SMITHY_SLUG_TO_MENU[secNorm];
      if (matchedMenu === 'patarimas') {
        return {
          dialogOpen: true,
          menu: 'patarimas' as SmithyMenuState,
          selectedItem: null,
          randomTipItem: findBySlugOrId(SMITHY_ITEMS, third) ?? SMITHY_ITEMS[0] ?? null,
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
      const itemInNpc = findBySlugOrId(SMITHY_ITEMS, second);
      if (itemInNpc) {
        return {
          dialogOpen: true,
          menu: itemInNpc.category as SmithyMenuState,
          selectedItem: itemInNpc,
          randomTipItem: null,
        };
      }
      return {
        dialogOpen: true,
        menu: 'root' as SmithyMenuState,
        selectedItem: null,
        randomTipItem: null,
      };
    }

    // Direct category shorthand (#kalve/sarvai)
    const directMenu = SMITHY_SLUG_TO_MENU[first];
    if (directMenu) {
      if (directMenu === 'patarimas') {
        return {
          dialogOpen: true,
          menu: 'patarimas' as SmithyMenuState,
          selectedItem: null,
          randomTipItem: findBySlugOrId(SMITHY_ITEMS, second) ?? SMITHY_ITEMS[0] ?? null,
        };
      }
      return {
        dialogOpen: true,
        menu: directMenu,
        selectedItem: null,
        randomTipItem: null,
      };
    }

    // Direct item (#kalve/<itemSlug> or #kalve/preke/<itemSlug>)
    const itemSeg = first === 'preke' ? second : subPath[0];
    const matchedItem = findBySlugOrId(SMITHY_ITEMS, itemSeg);
    if (matchedItem) {
      return {
        dialogOpen: true,
        menu:
          lastListMenu === 'all' || lastListMenu === 'patarejas'
            ? lastListMenu
            : (matchedItem.category as SmithyMenuState),
        selectedItem: matchedItem,
        randomTipItem: null,
      };
    }

    return {
      dialogOpen: false,
      menu: 'root' as SmithyMenuState,
      selectedItem: null,
      randomTipItem: null,
    };
  }, [subPath, lastListMenu]);

  const { dialogOpen, menu, selectedItem, randomTipItem } = routeState;
  const [activeArmorSlotFilter, setActiveArmorSlotFilter] = useState<ArmorPartSlot | 'all'>('all');
  const [selectedArmorParts, setSelectedArmorParts] = useState<
    Partial<Record<ArmorPartSlot, SmithyItem>>
  >({});

  const itemsByCategory = useMemo(() => {
    const grouped: Record<SmithyCategoryId, SmithyItem[]> = {
      armor: [],
      armor_parts: [],
      simple_melee: [],
      martial_melee: [],
      ranged: [],
      magic_weapons: [],
    };
    for (const item of SMITHY_ITEMS) {
      grouped[item.category].push(item);
    }
    return grouped;
  }, []);

  const armorPartsCountBySlot = useMemo(() => {
    const counts: Record<ArmorPartSlot, number> = {
      helmet: 0,
      chest: 0,
      gloves: 0,
      pants: 0,
    };
    for (const item of itemsByCategory.armor_parts) {
      if (item.armorSlot) {
        counts[item.armorSlot] += 1;
      }
    }
    return counts;
  }, [itemsByCategory.armor_parts]);

  const selectedPartsList = useMemo(() => {
    return ARMOR_PART_SLOTS.map((slot) => selectedArmorParts[slot.id]).filter(
      (item): item is SmithyItem => Boolean(item)
    );
  }, [selectedArmorParts]);

  const selectedPartsTotalCp = useMemo(
    () => selectedPartsList.reduce((sum, item) => sum + (item.priceCp ?? 0), 0),
    [selectedPartsList]
  );

  const selectedPartsTotalWeightLb = useMemo(
    () => selectedPartsList.reduce((sum, item) => sum + (item.weightLb ?? 0), 0),
    [selectedPartsList]
  );

  const toggleArmorPartInOrder = (item: SmithyItem) => {
    if (!item.armorSlot) return;
    const slot = item.armorSlot;
    setSelectedArmorParts((prev) => {
      if (prev[slot]?.id === item.id) {
        const next = { ...prev };
        delete next[slot];
        return next;
      }
      return { ...prev, [slot]: item };
    });
  };

  const clearArmorPartSlot = (slot: ArmorPartSlot) => {
    setSelectedArmorParts((prev) => {
      const next = { ...prev };
      delete next[slot];
      return next;
    });
  };

  const clearAllArmorParts = () => {
    setSelectedArmorParts({});
  };

  const categoryById = useMemo(
    () => new Map(SMITHY_CATEGORIES.map((c) => [c.id, c])),
    []
  );

  const itemsById = useMemo(
    () => new Map(SMITHY_ITEMS.map((item) => [item.id, item])),
    []
  );

  const sceneHotspotItems = useMemo(
    () => SMITHY_ITEMS.filter((item) => Boolean(item.sceneHotspot)),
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
    let base =
      menu === 'all'
        ? SMITHY_ITEMS
        : activeCategory
        ? itemsByCategory[activeCategory.id]
        : [];
    if (menu === 'armor_parts' && activeArmorSlotFilter !== 'all') {
      base = base.filter((item) => item.armorSlot === activeArmorSlotFilter);
    }
    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.dndTerm.toLowerCase().includes(q) ||
        (item.subGroup && item.subGroup.toLowerCase().includes(q)) ||
        (item.rarity && item.rarity.toLowerCase().includes(q)) ||
        item.statsSummary.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.mechanicalRule.toLowerCase().includes(q) ||
        item.price.toLowerCase().includes(q)
    );
  }, [menu, activeCategory, itemsByCategory, activeArmorSlotFilter, searchQuery]);

  const groupedCategoryItems = useMemo(() => {
    if (!activeCategory) return [];
    const hasSubGroups = filteredItems.some((item) => Boolean(item.subGroup));
    if (!hasSubGroups) {
      return [{ groupTitle: null as string | null, items: filteredItems }];
    }
    const groups: { groupTitle: string | null; items: SmithyItem[] }[] = [];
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

  const setMenu = (nextMenu: SmithyMenuState) => {
    setLastListMenu(nextMenu);
    if (nextMenu === 'root') {
      onNavigateSubPath?.(['kalvis']);
    } else if (nextMenu === 'patarimas') {
      pickRandomTip();
    } else {
      onNavigateSubPath?.(['kalvis', SMITHY_MENU_TO_SLUG[nextMenu]]);
    }
  };

  const setSelectedItem = (item: SmithyItem | null) => {
    if (!item) {
      const backMenu: SmithyMenuState =
        menu === 'root' || menu === 'patarimas'
          ? selectedItem?.category ?? 'armor'
          : menu;
      setMenu(backMenu);
      return;
    }
    if (menu === 'all' || menu === 'patarejas') {
      setLastListMenu(menu);
    } else {
      setLastListMenu(item.category);
    }
    if (item.armorSlot) {
      setActiveArmorSlotFilter(item.armorSlot);
    }
    onNavigateSubPath?.([getItemSlug(item)]);
  };

  const openMerchantMenu = (initialMenu: SmithyMenuState = 'root') => {
    setSearchQuery('');
    setActiveArmorSlotFilter('all');
    setHoveredOption(initialMenu === 'root' ? 'armor' : null);
    setMenu(initialMenu);
  };

  const pickRandomTip = () => {
    const pool = SMITHY_ITEMS;
    if (pool.length === 0) return;
    let next = pool[Math.floor(Math.random() * pool.length)];
    if (randomTipItem && pool.length > 1) {
      const filtered = pool.filter((item) => item.id !== randomTipItem.id);
      next = filtered[Math.floor(Math.random() * filtered.length)];
    }
    setLastListMenu('patarimas');
    onNavigateSubPath?.(['kalvis', 'patarimas', getItemSlug(next)]);
  };

  const handleDirectItemClick = (item: SmithyItem) => {
    setSearchQuery('');
    setActiveArmorSlotFilter(item.armorSlot ?? 'all');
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
      imageSrc={`${import.meta.env.BASE_URL}images/smithy.jpg`}
      imageAlt="Baltų Kalvė — ginklų, šarvų ir magiškų relikvijų krautuvė"
      loadingTitle="Kalvė"
      loadingSubtitle="Įžiebiama žaizdro ugnis…"
      aspectRatio={1024 / 571}
      initialScrollRatio={0.5}
      vignetteBackground="radial-gradient(circle at center, transparent 54%, rgba(12, 10, 9, 0.74) 100%)"
      ambientLayer={<AmbientEffects scene="smithy" />}
      renderHotspots={() => (
        <>
          {/* 1. BLACKSMITH NPC (KALVIS TAUTVILAS) HOTSPOT */}
          <a
            href={buildHash('smithy', ['kalvis'])}
            draggable={false}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              openMerchantMenu('root');
            }}
            onMouseEnter={() =>
              setHoveredLabel(
                `${SMITHY_MERCHANT.name} — Visos ${SMITHY_ITEMS.length} prekės: šarvai, ginklai, magiškos relikvijos ir paslaugos`
              )
            }
            onMouseLeave={() => setHoveredLabel(null)}
            style={{
              left: `${SMITHY_MERCHANT.hotspot.x}%`,
              top: `${SMITHY_MERCHANT.hotspot.y}%`,
              width: `${SMITHY_MERCHANT.hotspot.width}%`,
              height: `${SMITHY_MERCHANT.hotspot.height}%`,
            }}
            aria-label={SMITHY_MERCHANT.name}
            className="no-underline absolute z-20 hover:z-30 rounded-2xl cursor-pointer transition-all duration-300 hover:bg-amber-400/15 hover:ring-2 hover:ring-amber-300/90 hover:shadow-[0_0_32px_rgba(251,191,36,0.55)] flex flex-col items-center justify-start pt-1.5 gap-1 group"
          >
            {showHotspotHints && (
              <>
                <span className="w-3.5 h-3.5 rounded-full bg-amber-300 border-2 border-stone-950 shadow-[0_0_12px_rgba(251,191,36,0.95)] group-hover:scale-125 transition-transform shrink-0" />
                <span className="px-2.5 py-0.5 rounded-full bg-amber-950/95 border border-amber-300/90 text-amber-50 font-display text-[11px] md:text-xs font-bold whitespace-nowrap shadow-lg group-hover:scale-105 group-hover:bg-amber-800/95 transition-all">
                  {SMITHY_MERCHANT.name}
                </span>
              </>
            )}
          </a>

          {/* 2. DIRECT CLICKABLE ARMOR, WEAPONS & GLOWING MAGIC RELICS */}
          {sceneHotspotItems.map((item) => {
            const hotspot = item.sceneHotspot!;
            const style = getHotspotStyleClasses(hotspot.glowColor);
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
                href={buildHash('smithy', [getItemSlug(item)])}
                draggable={false}
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  handleDirectItemClick(item);
                }}
                onMouseEnter={() =>
                  setHoveredLabel(
                    `${item.isMagic ? '✦ ' : ''}${item.name} (${item.dndTerm}) — ${
                      item.price
                    } · ${item.statsSummary}`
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
                className={`no-underline absolute z-20 hover:z-30 rounded-xl cursor-pointer transition-all duration-200 ${
                  style.box
                } flex ${
                  hotspot.labelAbove ? 'flex-col-reverse' : 'flex-col'
                } ${alignClass} ${justifyClass} gap-0.5 group`}
              >
                {showHotspotHints && (
                  <>
                    <span
                      className={`w-2.5 h-2.5 rounded-full border-2 border-stone-950 group-hover:scale-125 transition-transform shrink-0 ${
                        style.dot
                      } ${item.isMagic ? 'animate-pulse' : ''}`}
                    />
                    <span
                      className={`px-1.5 py-0.5 rounded-full border font-display text-[9.5px] sm:text-[10.5px] font-bold leading-tight whitespace-nowrap shadow-md group-hover:scale-105 transition-all ${style.badge}`}
                    >
                      {item.isMagic ? '✦ ' : ''}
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
            <Hammer className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0" />
            <div className="min-w-0">
              <h1 className="font-display text-sm sm:text-base md:text-lg font-bold text-amber-200 leading-tight truncate">
                {SMITHY_MERCHANT.shopName}
              </h1>
              <p className="text-[11px] sm:text-xs text-amber-400/80 leading-snug">
                <span className="hidden sm:inline">
                  Kalbėkitės su kalviu Tautvilu arba spauskite ant šarvų ir ginklų (
                  {SMITHY_ITEMS.length} prek.)
                </span>
                <span className="sm:hidden">
                  Slinkite kalvę arba rinkitės veiksmą apačioje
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
        <div className="hidden md:block pointer-events-none fixed bottom-24 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-full bg-stone-950/92 border border-amber-500/70 text-amber-100 text-xs md:text-sm font-semibold shadow-xl whitespace-nowrap max-w-[92vw] truncate">
          {hoveredLabel}
        </div>
      )}

      {/* Mobile Bottom Quick-Access Bar */}
      {!anyDialogOpen && (
        <nav
          aria-label="Kalvės veiksmai"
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
            <Hammer className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Kalvis</span>
          </button>
          <button
            type="button"
            onClick={() => openMerchantMenu('magic_weapons')}
            className="inline-flex items-center justify-center gap-1 px-2 py-2 rounded-xl bg-cyan-950/75 active:bg-cyan-800/80 border border-cyan-400/55 text-cyan-100 font-display text-[11px] font-bold whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
            <span>Magiški</span>
          </button>
          <button
            type="button"
            onClick={() => openMerchantMenu('all')}
            className="inline-flex items-center justify-center gap-1 px-2 py-2 rounded-xl bg-emerald-950/75 active:bg-emerald-800/80 border border-emerald-500/50 text-emerald-100 font-display text-[11px] font-bold whitespace-nowrap"
          >
            <Package className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <span>Prekės</span>
          </button>
        </nav>
      )}

      {/* BLACKSMITH DIALOGUE WINDOW (Prototype I Shield Design) */}
      {dialogOpen && (
        <ShieldDialogFrame
          titlePlaque={SMITHY_MERCHANT.name}
          subtitlePlaque={SMITHY_MERCHANT.role}
          onClose={closeDialog}
          position="bottom"
          maxWidthClass="max-w-5xl"
        >
          {/* ======================== ROOT MENU ======================== */}
          {menu === 'root' && !selectedItem && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-start">
              <p className="lg:hidden text-amber-100/90 italic text-xs sm:text-sm leading-snug pb-2 border-b border-amber-700/35">
                „{SMITHY_MERCHANT.greeting}“
              </p>
              <div className="lg:col-span-7 space-y-1 pl-1">
                {SMITHY_CATEGORIES.map((cat) => (
                  <ShieldOption
                    key={cat.id}
                    size="md"
                    label={
                      cat.id === 'magic_weapons'
                        ? `${cat.numberLabel}. ✦ ${cat.title}`
                        : `${cat.numberLabel}. ${cat.title}`
                    }
                    rightBadge={`${itemsByCategory[cat.id].length} prek.`}
                    active={hoveredOption === cat.id}
                    onMouseEnter={() => setHoveredOption(cat.id)}
                    onClick={() => {
                      setSearchQuery('');
                      setActiveArmorSlotFilter('all');
                      setMenu(cat.id);
                    }}
                  />
                ))}

                <div className="pt-2 mt-2 border-t border-stone-800/90 space-y-1">
                  <ShieldOption
                    size="md"
                    label="Visos prekės ir paieška (pilna lentelė)"
                    rightBadge={`${SMITHY_ITEMS.length} prek.`}
                    active={hoveredOption === 'all'}
                    onMouseEnter={() => setHoveredOption('all')}
                    onClick={() => {
                      setSearchQuery('');
                      setMenu('all');
                    }}
                  />
                  <ShieldOption
                    size="md"
                    label="Kalvio paslaugos, pasidabravimas ir 5e taisyklės"
                    rightBadge="PHB / XGtE"
                    active={hoveredOption === 'paslaugos'}
                    onMouseEnter={() => setHoveredOption('paslaugos')}
                    onClick={() => {
                      setSearchQuery('');
                      setMenu('paslaugos');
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
                    label="Atsitiktinis kalvio patarimas"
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

              <div className="hidden lg:block lg:col-span-5 lg:border-l border-amber-700/35 lg:pl-5 space-y-3">
                <p className="text-amber-100/95 italic text-sm sm:text-base leading-relaxed">
                  „{SMITHY_MERCHANT.greeting}“
                </p>
                <div className="p-3 rounded bg-amber-950/35 border border-amber-600/40 text-xs sm:text-sm text-amber-200/90 leading-relaxed">
                  <span className="font-display uppercase tracking-wider text-amber-400 font-bold block mb-1 text-[11px]">
                    XV a. Baltų kalvė ir ginklinė
                  </span>
                  {hoveredOption && categoryById.has(hoveredOption as SmithyCategoryId) ? (
                    <>
                      <strong className="text-[#fef08a] block mb-0.5">
                        {categoryById.get(hoveredOption as SmithyCategoryId)?.title}
                      </strong>
                      {categoryById.get(hoveredOption as SmithyCategoryId)?.intro}
                    </>
                  ) : (
                    <>
                      Čia rasi pilnus D&amp;D 5e šarvų komplektus, atskiras šarvų dalis (šalmus,
                      krūtinės šarvus, pirštines ir kelnes), visus kovos ginklus su XV a. LDK
                      atitikmenimis bei 12 magiškų ginklų ir kalvės relikvijų. Spausk skyrių arba
                      bet kurį daiktą scenoje!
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
                    {SMITHY_CATEGORIES.map((cat) => {
                      const isMagicCat = cat.id === 'magic_weapons';
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            setMenu(cat.id);
                            setSearchQuery('');
                            if (cat.id !== 'armor_parts') {
                              setActiveArmorSlotFilter('all');
                            }
                          }}
                          className={`px-2.5 py-1 rounded font-display text-[10.5px] sm:text-[11px] uppercase tracking-wider font-bold whitespace-nowrap shrink-0 transition-colors ${
                            menu === cat.id
                              ? isMagicCat
                                ? 'bg-cyan-500/25 border border-cyan-300 text-cyan-100'
                                : 'bg-amber-500/25 border border-[#fef08a] text-[#fef08a]'
                              : isMagicCat
                              ? 'bg-cyan-950/45 border border-cyan-600/50 text-cyan-200 hover:text-cyan-100'
                              : 'bg-black/35 border border-stone-700 text-stone-300 hover:text-amber-200'
                          }`}
                        >
                          {cat.numberLabel}. {isMagicCat ? '✦ ' : ''}
                          {cat.shortTitle} ({itemsByCategory[cat.id].length})
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => setMenu('all')}
                      className={`px-2.5 py-1 rounded font-display text-[10.5px] sm:text-[11px] uppercase tracking-wider font-bold whitespace-nowrap shrink-0 transition-colors ${
                        menu === 'all'
                          ? 'bg-amber-500/25 border border-[#fef08a] text-[#fef08a]'
                          : 'bg-black/35 border border-stone-700 text-stone-300 hover:text-amber-200'
                      }`}
                    >
                      Visos ({SMITHY_ITEMS.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setMenu('paslaugos');
                      }}
                      className="px-2.5 py-1 rounded font-display text-[10.5px] sm:text-[11px] uppercase tracking-wider font-bold whitespace-nowrap shrink-0 transition-colors bg-orange-950/50 border border-orange-500/45 text-orange-200 hover:text-orange-100"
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
                    placeholder="Ieškoti (pvz., šalmas, pirštinės, kelnės, kirasa)..."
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
                  Visas Kalvės prekių sąrašas ({filteredItems.length} iš {SMITHY_ITEMS.length}).
                  Paspauskite eilutę norėdami atverti detales, kainą ir D&amp;D 5e taisykles.
                </p>
              )}

              {/* Optional DM Note */}
              {activeCategory?.dmNote && (
                <div className="p-2.5 rounded bg-cyan-950/35 border border-cyan-400/35 text-xs text-cyan-100/90 leading-relaxed">
                  <span className="font-display uppercase tracking-wider text-cyan-300 font-bold mr-1.5">
                    Pastaba DM’ui:
                  </span>
                  {activeCategory.dmNote}
                </div>
              )}

              {/* Separate Armor Parts: 4-Slot Order Panel & Slot Filter Tabs */}
              {menu === 'armor_parts' && (
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-amber-950/25 border border-amber-600/45 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-amber-300 font-bold">
                        <Shield className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>
                          Atskirų šarvų dalių pasirinkimas ({selectedPartsList.length}/4)
                        </span>
                      </div>
                      <span className="text-[11px] text-stone-400 italic">
                        Gali pirkti tik 1 norimą dalį arba susirinkti savo derinį
                      </span>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                      {ARMOR_PART_SLOTS.map((slot) => {
                        const chosen = selectedArmorParts[slot.id];
                        const isFiltered = activeArmorSlotFilter === slot.id;
                        return (
                          <div
                            key={slot.id}
                            className={`rounded border p-2 transition-colors ${
                              chosen
                                ? 'bg-emerald-950/35 border-emerald-500/60'
                                : isFiltered
                                ? 'bg-amber-900/25 border-amber-400/70'
                                : 'bg-black/45 border-stone-700/80'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1 mb-0.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setActiveArmorSlotFilter((prev) =>
                                    prev === slot.id ? 'all' : slot.id
                                  )
                                }
                                className="font-display text-[10.5px] uppercase tracking-wider font-bold text-amber-300 hover:text-[#fef08a] text-left"
                              >
                                {slot.label}
                              </button>
                              {chosen && (
                                <button
                                  type="button"
                                  onClick={() => clearArmorPartSlot(slot.id)}
                                  aria-label={`Pašalinti ${slot.label}`}
                                  title="Pašalinti iš užsakymo"
                                  className="text-stone-400 hover:text-red-300 transition-colors"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>

                            {chosen ? (
                              <button
                                type="button"
                                onClick={() => setSelectedItem(chosen)}
                                className="w-full text-left group"
                              >
                                <div className="text-xs font-semibold text-emerald-100 group-hover:text-[#fef08a] leading-tight line-clamp-2">
                                  {chosen.name}
                                </div>
                                <div className="text-[11px] text-amber-300/90 font-display font-bold mt-0.5">
                                  {chosen.price}
                                </div>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setActiveArmorSlotFilter(slot.id)}
                                className="w-full text-left text-[11px] text-stone-400 hover:text-amber-200 italic leading-snug"
                              >
                                Nepasirinkta · Rodyti {slot.pluralLabel.toLowerCase()} ›
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {selectedPartsList.length > 0 && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-amber-700/35 text-xs">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="text-amber-100">
                            <strong className="text-[#fef08a]">Bendra kaina:</strong>{' '}
                            {formatSmithyCopperPrice(selectedPartsTotalCp)}
                          </span>
                          <span className="text-stone-300">
                            <strong className="text-amber-300">Svoris:</strong>{' '}
                            {selectedPartsTotalWeightLb} lb.
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={clearAllArmorParts}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-stone-900/90 hover:bg-red-950/70 border border-stone-700 hover:border-red-500/60 text-stone-300 hover:text-red-200 text-[11px] font-display uppercase tracking-wider transition-colors"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Išvalyti</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Slot Filter Pills */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setActiveArmorSlotFilter('all')}
                      className={`px-2.5 py-1 rounded font-display text-[11px] uppercase tracking-wider font-bold transition-colors ${
                        activeArmorSlotFilter === 'all'
                          ? 'bg-amber-500/25 border border-[#fef08a] text-[#fef08a]'
                          : 'bg-black/40 border border-stone-700 text-stone-300 hover:text-amber-200'
                      }`}
                    >
                      Visos dalys ({itemsByCategory.armor_parts.length})
                    </button>
                    {ARMOR_PART_SLOTS.map((slot) => {
                      const isActive = activeArmorSlotFilter === slot.id;
                      const hasChosen = Boolean(selectedArmorParts[slot.id]);
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => setActiveArmorSlotFilter(slot.id)}
                          className={`px-2.5 py-1 rounded font-display text-[11px] uppercase tracking-wider font-bold transition-colors inline-flex items-center gap-1 ${
                            isActive
                              ? 'bg-amber-500/25 border border-[#fef08a] text-[#fef08a]'
                              : 'bg-black/40 border border-stone-700 text-stone-300 hover:text-amber-200'
                          }`}
                        >
                          {hasChosen && <Check className="w-3 h-3 text-emerald-400 shrink-0" />}
                          <span>
                            {slot.pluralLabel} ({armorPartsCountBySlot[slot.id]})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Item List or Full Table */}
              {filteredItems.length === 0 ? (
                <div className="p-6 text-center rounded bg-black/40 border border-stone-800 text-stone-400 text-sm italic">
                  Pagal užklausą „{searchQuery}“ prekių nerasta. Pabandykite kitą žodį arba
                  perjunkite į „Visos ({SMITHY_ITEMS.length})“.
                </div>
              ) : menu === 'all' ? (
                <>
                  {/* Mobile Stacked Cards (zero horizontal clipping) */}
                  <div className="md:hidden divide-y divide-stone-800/85 rounded border border-stone-700/80 bg-black/40">
                    {filteredItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="w-full text-left p-3 hover:bg-amber-900/25 active:bg-amber-900/35 transition-colors space-y-1 cursor-pointer"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-bold text-sm text-[#fef08a] leading-snug">
                            {item.isMagic && (
                              <span className="text-cyan-300 mr-1" title="Magiškas daiktas">
                                ✦
                              </span>
                            )}
                            {item.name}
                          </span>
                          <span className="text-xs text-amber-200 font-display font-bold text-right shrink-0">
                            {item.price}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-xs">
                          <span className="text-stone-400 italic">{item.dndTerm}</span>
                          <span className="text-stone-300">{item.statsSummary}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Desktop Table */}
                  <div className="hidden md:block overflow-x-auto rounded border border-stone-700/80 bg-black/40">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-stone-700 bg-amber-950/40 text-amber-300 font-display uppercase text-[11px] tracking-wider">
                          <th className="py-2 px-3">XV a. baltiškas pavadinimas</th>
                          <th className="py-2 px-3">Oficialus 5e terminas</th>
                          <th className="py-2 px-3 hidden lg:table-cell">AC / Žala ir savybės</th>
                          <th className="py-2 px-3 whitespace-nowrap">Kaina</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-800/80">
                        {filteredItems.map((item) => (
                          <tr
                            key={item.id}
                            onClick={() => setSelectedItem(item)}
                            className="hover:bg-amber-900/25 cursor-pointer transition-colors"
                          >
                            <td className="py-2 px-3 font-bold text-[#fef08a]">
                              {item.isMagic && (
                                <span className="text-cyan-300 mr-1" title="Magiškas daiktas">
                                  ✦
                                </span>
                              )}
                              {item.name}
                            </td>
                            <td className="py-2 px-3 text-stone-400 italic">{item.dndTerm}</td>
                            <td className="py-2 px-3 text-stone-200 hidden lg:table-cell">
                              {item.statsSummary}
                            </td>
                            <td className="py-2 px-3 text-amber-200 font-display font-bold whitespace-nowrap">
                              {item.price}
                            </td>
                          </tr>
                        ))}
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
                      {group.items.map((item) => {
                        const isPartSelected = Boolean(
                          item.armorSlot && selectedArmorParts[item.armorSlot]?.id === item.id
                        );
                        if (item.armorSlot) {
                          return (
                            <div key={item.id} className="flex items-stretch gap-1.5">
                              <div className="flex-1 min-w-0">
                                <ShieldOption
                                  size="md"
                                  label={`${item.name} (${item.dndTerm}) — ${item.statsSummary}`}
                                  rightBadge={item.price}
                                  active={hoveredOption === item.id || isPartSelected}
                                  onMouseEnter={() => setHoveredOption(item.id)}
                                  onClick={() => setSelectedItem(item)}
                                />
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleArmorPartInOrder(item)}
                                title={
                                  isPartSelected
                                    ? 'Pašalinti šią dalį iš užsakymo'
                                    : 'Įtraukti šią dalį į atskirą užsakymą'
                                }
                                className={`shrink-0 self-center px-2.5 py-1.5 rounded font-display text-[10.5px] sm:text-[11px] uppercase tracking-wider font-bold inline-flex items-center gap-1 transition-colors ${
                                  isPartSelected
                                    ? 'bg-emerald-900/75 hover:bg-emerald-800/80 border border-emerald-400/80 text-emerald-100'
                                    : 'bg-amber-950/60 hover:bg-amber-800/60 border border-amber-600/60 text-amber-200 hover:text-[#fef08a]'
                                }`}
                              >
                                {isPartSelected ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                                    <span className="hidden sm:inline">Pasirinkta</span>
                                  </>
                                ) : (
                                  <>
                                    <Plus className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                                    <span className="hidden sm:inline">Pirkti atskirai</span>
                                  </>
                                )}
                              </button>
                            </div>
                          );
                        }
                        return (
                          <ShieldOption
                            key={item.id}
                            size="md"
                            label={`${item.isMagic ? '✦ ' : ''}${item.name} (${item.dndTerm}) — ${
                              item.statsSummary
                            }`}
                            rightBadge={
                              item.rarity ? `${item.rarity} · ${item.price}` : item.price
                            }
                            active={hoveredOption === item.id}
                            onMouseEnter={() => setHoveredOption(item.id)}
                            onClick={() => setSelectedItem(item)}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ======================== LEVEL & CLASS ADVISOR ======================== */}
          {menu === 'patarejas' && !selectedItem && (
            <NpcAdvisorPanel
              idPrefix="smithy-advisor"
              headerTitle="Kalvio Tautvilo patarimas pagal tavo lygį ir klasę"
              onBack={() => setMenu('root')}
              classContextMode="armor_weapon"
              getAdvice={getSmithyAdvice}
              itemsHeading="Rekomenduojami šarvai ir ginklai Kalvėje (paspausk norėdamas peržiūrėti):"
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

          {/* ======================== SERVICES & SMITHY RULES ======================== */}
          {menu === 'paslaugos' && !selectedItem && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700/80 pb-2.5">
                <span className="font-display text-sm uppercase tracking-widest text-amber-400 font-bold">
                  Kalvio paslaugos, pasidabravimas ir D&amp;D 5e taisyklės
                </span>
                <button
                  type="button"
                  onClick={() => setMenu('root')}
                  className="text-sm text-[#fef08a] hover:underline font-serif italic"
                >
                  ‹ Atgal į pagrindinį meniu
                </button>
              </div>

              {/* Blacksmith Services */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-display uppercase tracking-wider text-orange-300 font-bold">
                  <Wrench className="w-3.5 h-3.5" />
                  <span>Kalvio Tautvilo dirbtuvės paslaugos</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {SMITHY_SERVICES.map((svc) => (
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

              {/* 5e Rules Reference */}
              <div className="space-y-2.5 pt-2 border-t border-stone-800">
                <div className="flex items-center gap-2 text-xs font-display uppercase tracking-wider text-cyan-300 font-bold">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Šarvų ir magiškų ginklų taisyklės (PHB / DMG / XGtE)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {SMITHY_RULES.map((rule) => (
                    <div
                      key={rule.id}
                      className="p-3 rounded bg-black/45 border border-cyan-900/50 space-y-1.5"
                    >
                      <div>
                        <h4 className="font-display text-sm font-bold text-cyan-200">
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

          {/* ======================== RANDOM SMITH TIP ======================== */}
          {menu === 'patarimas' && randomTipItem && !selectedItem && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700/80 pb-2">
                <span className="font-display text-sm uppercase tracking-widest text-amber-400 font-bold">
                  Kalvio patarimas • {randomTipItem.name} ({randomTipItem.price})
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
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#fef08a] flex items-center gap-1.5 flex-wrap">
                    {selectedItem.isMagic && (
                      <Flame className="w-4 h-4 text-cyan-300 shrink-0" />
                    )}
                    <span>{selectedItem.name}</span>
                    <span className="text-sm font-normal text-stone-400 italic">
                      ({selectedItem.dndTerm})
                    </span>
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-0.5 rounded bg-amber-950 border border-amber-400 text-[#fef08a] font-display text-xs sm:text-sm font-bold">
                    Kaina: {selectedItem.price}
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-emerald-950/90 border border-emerald-500/60 text-emerald-200 font-display text-xs font-bold">
                    {selectedItem.statsSummary}
                  </span>
                  {selectedItem.rarity && (
                    <span className="px-2.5 py-0.5 rounded bg-cyan-950/90 border border-cyan-400/60 text-cyan-200 font-display text-xs font-bold">
                      {selectedItem.rarity}
                      {selectedItem.attunement ? ' · Attunement' : ''}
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

              {/* Separate Armor Part Action Bar */}
              {selectedItem.armorSlot && (() => {
                const slotMeta = ARMOR_PART_SLOTS.find((s) => s.id === selectedItem.armorSlot);
                const isInOrder =
                  selectedArmorParts[selectedItem.armorSlot]?.id === selectedItem.id;
                return (
                  <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded bg-amber-950/35 border border-amber-600/45">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleArmorPartInOrder(selectedItem)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-display text-xs uppercase tracking-wider font-bold transition-colors ${
                          isInOrder
                            ? 'bg-emerald-900/80 hover:bg-emerald-800 border border-emerald-400 text-emerald-100'
                            : 'bg-amber-600/30 hover:bg-amber-500/40 border border-amber-400 text-[#fef08a]'
                        }`}
                      >
                        {isInOrder ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-300" />
                            <span>Pasirinkta užsakyme (Pašalinti)</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 text-amber-300" />
                            <span>
                              Pirkti atskirai ({slotMeta?.label ?? 'Šarvų dalis'})
                            </span>
                          </>
                        )}
                      </button>

                      {slotMeta && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveArmorSlotFilter(slotMeta.id);
                            setMenu('armor_parts');
                          }}
                          className="text-xs font-display uppercase tracking-wider text-amber-300 hover:text-[#fef08a] underline underline-offset-2"
                        >
                          Rodyti visus: {slotMeta.pluralLabel} ({armorPartsCountBySlot[slotMeta.id]})
                        </button>
                      )}
                    </div>

                    {selectedPartsList.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveArmorSlotFilter('all');
                          setMenu('armor_parts');
                        }}
                        className="text-xs text-emerald-200 hover:text-[#fef08a] font-display font-bold"
                      >
                        Užsakyme: {selectedPartsList.length}/4 ·{' '}
                        {formatSmithyCopperPrice(selectedPartsTotalCp)} ›
                      </button>
                    )}
                  </div>
                );
              })()}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="p-3 rounded bg-black/40 border border-stone-700/80">
                  <div className="text-xs font-display uppercase text-amber-400 font-bold mb-1">
                    Aprašymas ir kultūrinis kontekstas
                  </div>
                  <p className="text-stone-200 leading-relaxed">{selectedItem.description}</p>
                </div>
                <div
                  className={`p-3 rounded bg-black/40 border ${
                    selectedItem.isMagic ? 'border-cyan-600/60' : 'border-stone-700/80'
                  }`}
                >
                  <div
                    className={`text-xs font-display uppercase font-bold mb-1 ${
                      selectedItem.isMagic ? 'text-cyan-300' : 'text-amber-400'
                    }`}
                  >
                    {selectedItem.isMagic
                      ? 'Magiškos savybės ir D&D 5e efektas'
                      : 'D&D 5e taisyklė ir panaudojimas žaidime'}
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
                    Kada ir kam geriausia rinktis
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
