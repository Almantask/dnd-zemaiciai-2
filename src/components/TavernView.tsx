import React, { useMemo, useState } from 'react';
import { ArrowLeft, Beer, Dices, Eye, Users, Utensils } from 'lucide-react';
import { ShopItem, TavernHero, HeroTopic } from '../types';
import { TAVERN_ITEMS, TAVERN_KEEPER } from '../data/tavernData';
import { TAVERN_HEROES } from '../data/heroesData';
import { AmbientEffects } from './AmbientEffects';
import { PanoramicScene } from './PanoramicScene';
import { ExitZone } from './ExitZone';
import { DiceRollerModal } from './DiceRollerModal';
import {
  HeroDialogueMode,
  HeroDialogueWindow,
  KeeperDialogueWindow,
  KeeperMenuState,
} from './DialoguePrototypes';
import {
  buildHash,
  findBySlugOrId,
  getItemSlug,
  isModifiedClick,
  normalizeSegment,
} from '../utils/routing';
import type { SubPathNavigateOptions } from '../App';

interface TavernViewProps {
  onExit: () => void;
  isGlobalMenuOpen?: boolean;
  subPath?: string[];
  onNavigateSubPath?: (segments: string[], options?: SubPathNavigateOptions) => void;
}

export const TavernView: React.FC<TavernViewProps> = ({
  onExit,
  isGlobalMenuOpen = false,
  subPath = [],
  onNavigateSubPath,
}) => {
  const [lastKeeperMenu, setLastKeeperMenu] = useState<KeeperMenuState>('root');
  const [showHotspotHints, setShowHotspotHints] = useState(true);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  const buyableItems = useMemo(
    () => TAVERN_ITEMS.filter((i) => i.category !== 'lodging'),
    []
  );

  const lodgingServices = useMemo(
    () => TAVERN_ITEMS.filter((i) => i.category === 'lodging'),
    []
  );

  const counterHotspotItems = useMemo(
    () => TAVERN_ITEMS.filter((i) => Boolean(i.counterHotspot)),
    []
  );

  // Derive dialog state cleanly from URL subPath
  const routeState = useMemo(() => {
    const first = subPath[0] ? normalizeSegment(subPath[0]) : '';
    const second = subPath[1];
    const third = subPath[2];

    if (!first || first === 'kauliukai' || first === 'losejas') {
      return {
        keeperDialogOpen: false,
        keeperMenu: 'root' as KeeperMenuState,
        selectedItem: null as ShopItem | null,
        randomTipItem: null as ShopItem | null,
        selectedHero: null as TavernHero | null,
        heroMode: 'patarejas' as HeroDialogueMode,
        selectedHeroTopic: null as HeroTopic | null,
        diceRollerOpen: first === 'kauliukai' || first === 'losejas',
      };
    }

    // 1. Tavernkeeper NPC (#smukle/smuklininkas/... or #smukle/butigeidis/...)
    if (first === 'smuklininkas' || first === 'butigeidis') {
      const secNorm = second ? normalizeSegment(second) : '';
      if (!secNorm) {
        return {
          keeperDialogOpen: true,
          keeperMenu: 'root' as KeeperMenuState,
          selectedItem: null,
          randomTipItem: null,
          selectedHero: null,
          heroMode: 'patarejas' as HeroDialogueMode,
          selectedHeroTopic: null,
        };
      }
      if (secNorm === 'pirkti' || secNorm === 'paslaugos' || secNorm === 'patarejas') {
        return {
          keeperDialogOpen: true,
          keeperMenu: secNorm as KeeperMenuState,
          selectedItem: null,
          randomTipItem: null,
          selectedHero: null,
          heroMode: 'patarejas' as HeroDialogueMode,
          selectedHeroTopic: null,
        };
      }
      if (secNorm === 'patarimas') {
        const tipItem = findBySlugOrId(TAVERN_ITEMS, third) ?? TAVERN_ITEMS[0] ?? null;
        return {
          keeperDialogOpen: true,
          keeperMenu: 'patarimas' as KeeperMenuState,
          selectedItem: null,
          randomTipItem: tipItem,
          selectedHero: null,
          heroMode: 'patarejas' as HeroDialogueMode,
          selectedHeroTopic: null,
        };
      }
      const itemInKeeper = findBySlugOrId(TAVERN_ITEMS, second);
      if (itemInKeeper) {
        return {
          keeperDialogOpen: true,
          keeperMenu: (itemInKeeper.category === 'lodging'
            ? 'paslaugos'
            : 'pirkti') as KeeperMenuState,
          selectedItem: itemInKeeper,
          randomTipItem: null,
          selectedHero: null,
          heroMode: 'patarejas' as HeroDialogueMode,
          selectedHeroTopic: null,
        };
      }
      return {
        keeperDialogOpen: true,
        keeperMenu: 'root' as KeeperMenuState,
        selectedItem: null,
        randomTipItem: null,
        selectedHero: null,
        heroMode: 'patarejas' as HeroDialogueMode,
        selectedHeroTopic: null,
      };
    }

    // 2. Heroes at the table (#smukle/saulys/... or #smukle/herojai/saulys/...)
    const heroCandidateSeg = first === 'herojai' || first === 'herojus' ? second : subPath[0];
    const heroModeSeg = first === 'herojai' || first === 'herojus' ? third : second;
    const heroTopicSeg = first === 'herojai' || first === 'herojus' ? subPath[3] : third;

    const matchedHero =
      findBySlugOrId(TAVERN_HEROES, heroCandidateSeg) ??
      (first === 'herojai' || first === 'herojus' ? TAVERN_HEROES[0] : null);
    if (matchedHero) {
      const modeNorm = heroModeSeg ? normalizeSegment(heroModeSeg) : '';
      if (modeNorm === 'temos') {
        const topic =
          findBySlugOrId(matchedHero.topics, heroTopicSeg) ??
          matchedHero.topics[0] ??
          null;
        return {
          keeperDialogOpen: false,
          keeperMenu: 'root' as KeeperMenuState,
          selectedItem: null,
          randomTipItem: null,
          selectedHero: matchedHero,
          heroMode: 'temos' as HeroDialogueMode,
          selectedHeroTopic: topic,
        };
      }
      // Check if second segment directly matches a topic
      const directTopic = findBySlugOrId(matchedHero.topics, heroModeSeg);
      if (directTopic) {
        return {
          keeperDialogOpen: false,
          keeperMenu: 'root' as KeeperMenuState,
          selectedItem: null,
          randomTipItem: null,
          selectedHero: matchedHero,
          heroMode: 'temos' as HeroDialogueMode,
          selectedHeroTopic: directTopic,
        };
      }
      return {
        keeperDialogOpen: false,
        keeperMenu: 'root' as KeeperMenuState,
        selectedItem: null,
        randomTipItem: null,
        selectedHero: matchedHero,
        heroMode: 'patarejas' as HeroDialogueMode,
        selectedHeroTopic: matchedHero.topics[0] ?? null,
      };
    }

    // 3. Direct tavern item (#smukle/<itemSlug> or #smukle/preke/<itemSlug>)
    const itemSeg = first === 'preke' ? second : subPath[0];
    const matchedItem = findBySlugOrId(TAVERN_ITEMS, itemSeg);
    if (matchedItem) {
      return {
        keeperDialogOpen: true,
        keeperMenu:
          lastKeeperMenu === 'patarejas'
            ? 'patarejas'
            : ((matchedItem.category === 'lodging'
                ? 'paslaugos'
                : 'pirkti') as KeeperMenuState),
        selectedItem: matchedItem,
        randomTipItem: null,
        selectedHero: null,
        heroMode: 'patarejas' as HeroDialogueMode,
        selectedHeroTopic: null,
      };
    }

    return {
      keeperDialogOpen: false,
      keeperMenu: 'root' as KeeperMenuState,
      selectedItem: null,
      randomTipItem: null,
      selectedHero: null,
      heroMode: 'patarejas' as HeroDialogueMode,
      selectedHeroTopic: null,
    };
  }, [subPath, lastKeeperMenu]);

  const {
    keeperDialogOpen,
    keeperMenu,
    selectedItem,
    randomTipItem,
    selectedHero,
    heroMode,
    selectedHeroTopic,
    diceRollerOpen = false,
  } = routeState;

  const navigateTavern = (segments: string[], options?: SubPathNavigateOptions) => {
    onNavigateSubPath?.(segments, options);
  };

  const openKeeperDialog = () => {
    setLastKeeperMenu('root');
    navigateTavern(['smuklininkas']);
  };

  const openDiceRoller = () => {
    navigateTavern(['kauliukai']);
  };

  const setKeeperMenuAndRoute = (nextMenu: KeeperMenuState) => {
    setLastKeeperMenu(nextMenu);
    if (nextMenu === 'root') {
      navigateTavern(['smuklininkas']);
    } else if (nextMenu === 'patarimas') {
      pickRandomTip();
    } else {
      navigateTavern(['smuklininkas', nextMenu]);
    }
  };

  const pickRandomTip = () => {
    const pool = TAVERN_ITEMS;
    if (pool.length === 0) return;
    let next = pool[Math.floor(Math.random() * pool.length)];
    if (randomTipItem && pool.length > 1) {
      const filtered = pool.filter((item) => item.id !== randomTipItem.id);
      next = filtered[Math.floor(Math.random() * filtered.length)];
    }
    setLastKeeperMenu('patarimas');
    navigateTavern(['smuklininkas', 'patarimas', getItemSlug(next)]);
  };

  const handleSelectItem = (item: ShopItem | null) => {
    if (!item) {
      const backMenu =
        keeperMenu === 'patarejas'
          ? 'patarejas'
          : selectedItem?.category === 'lodging'
          ? 'paslaugos'
          : 'pirkti';
      navigateTavern(['smuklininkas', backMenu]);
      return;
    }
    if (keeperMenu === 'patarejas') {
      setLastKeeperMenu('patarejas');
    } else {
      setLastKeeperMenu(item.category === 'lodging' ? 'paslaugos' : 'pirkti');
    }
    navigateTavern([getItemSlug(item)]);
  };

  const handleDirectCounterItemClick = (item: ShopItem) => {
    setLastKeeperMenu(item.category === 'lodging' ? 'paslaugos' : 'pirkti');
    navigateTavern([getItemSlug(item)]);
  };

  const handleHeroClick = (hero: TavernHero) => {
    const heroSlug = getItemSlug(hero);
    if (selectedHero && heroMode === 'temos') {
      const firstTopic = hero.topics[0];
      navigateTavern(
        firstTopic ? [heroSlug, 'temos', getItemSlug(firstTopic)] : [heroSlug, 'temos']
      );
    } else {
      navigateTavern([heroSlug]);
    }
  };

  const handleHeroModeChange = (mode: HeroDialogueMode) => {
    if (!selectedHero) return;
    const heroSlug = getItemSlug(selectedHero);
    if (mode === 'temos') {
      const topic = selectedHeroTopic ?? selectedHero.topics[0];
      navigateTavern(
        topic ? [heroSlug, 'temos', getItemSlug(topic)] : [heroSlug, 'temos']
      );
    } else {
      navigateTavern([heroSlug]);
    }
  };

  const handleHeroTopicSelect = (topic: HeroTopic | null) => {
    if (!selectedHero) return;
    const heroSlug = getItemSlug(selectedHero);
    if (topic) {
      navigateTavern([heroSlug, 'temos', getItemSlug(topic)]);
    } else {
      navigateTavern([heroSlug, 'temos']);
    }
  };

  const closeAllDialogs = () => {
    setLastKeeperMenu('root');
    navigateTavern([]);
  };

  const anyDialogOpen = Boolean(
    isGlobalMenuOpen || keeperDialogOpen || selectedHero || diceRollerOpen
  );

  return (
    <PanoramicScene
      imageSrc={`${import.meta.env.BASE_URL}images/tavern.jpg`}
      imageAlt="Smuklės vidus"
      loadingTitle="Smuklė „Juodasis Lokys“"
      loadingSubtitle="Atveriamos smuklės durys…"
      aspectRatio={1024 / 570}
      initialScrollRatio={0.42}
      vignetteBackground="radial-gradient(circle at center, transparent 55%, rgba(12, 10, 9, 0.7) 100%)"
      ambientLayer={<AmbientEffects scene="tavern" />}
      renderHotspots={() => (
        <>
          {/* 1. TAVERNKEEPER HOTSPOT */}
          <a
            href={buildHash('tavern', ['smuklininkas'])}
            draggable={false}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              openKeeperDialog();
            }}
            onMouseEnter={() =>
              setHoveredLabel(`${TAVERN_KEEPER.name} — Pirkti / Paslaugos / Patarimas`)
            }
            onMouseLeave={() => setHoveredLabel(null)}
            style={{
              left: `${TAVERN_KEEPER.hotspot.x}%`,
              top: `${TAVERN_KEEPER.hotspot.y}%`,
              width: `${TAVERN_KEEPER.hotspot.width}%`,
              height: `${TAVERN_KEEPER.hotspot.height}%`,
            }}
            aria-label={TAVERN_KEEPER.name}
            className="no-underline absolute z-20 rounded-2xl cursor-pointer transition-all duration-300 hover:bg-amber-400/15 hover:ring-2 hover:ring-amber-300/80 hover:shadow-[0_0_30px_rgba(251,191,36,0.45)] flex flex-col items-center justify-center gap-1.5 group"
          >
            {showHotspotHints && (
              <>
                <span className="w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-stone-950 shadow-[0_0_10px_rgba(251,191,36,0.95)] group-hover:scale-125 transition-transform shrink-0" />
                <span className="px-2.5 py-0.5 rounded-full bg-stone-950/90 border border-amber-400/80 text-amber-100 font-display text-[11px] md:text-xs font-bold whitespace-nowrap shadow-lg group-hover:scale-105 group-hover:bg-amber-900/95 group-hover:border-amber-300 transition-all">
                  {TAVERN_KEEPER.name}
                </span>
              </>
            )}
          </a>

          {/* 2. COUNTER & SHELF DIRECT ITEMS HOTSPOTS */}
          {counterHotspotItems.map((item) => {
            const hotspot = item.counterHotspot!;
            const labelAbove =
              hotspot.labelAbove ??
              (item.id === 'drink-ale-pint' || item.id === 'travel-feed');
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
                href={buildHash('tavern', [getItemSlug(item)])}
                draggable={false}
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  handleDirectCounterItemClick(item);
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
                  labelAbove ? 'flex-col-reverse' : 'flex-col'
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

          {/* 3. HEROES SITTING AT THE TABLE */}
          {TAVERN_HEROES.map((hero) => {
            const labelAbove = hero.id === 'mage';
            return (
              <a
                key={hero.id}
                href={buildHash('tavern', [getItemSlug(hero)])}
                draggable={false}
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  handleHeroClick(hero);
                }}
                onMouseEnter={() => setHoveredLabel(`${hero.name} — ${hero.specialty}`)}
                onMouseLeave={() => setHoveredLabel(null)}
                style={{
                  left: `${hero.hotspot.x}%`,
                  top: `${hero.hotspot.y}%`,
                  width: `${hero.hotspot.width}%`,
                  height: `${hero.hotspot.height}%`,
                }}
                aria-label={hero.name}
                className={`no-underline absolute z-20 rounded-2xl cursor-pointer transition-all duration-300 hover:bg-sky-400/15 hover:ring-2 hover:ring-sky-300/80 hover:shadow-[0_0_25px_rgba(56,189,248,0.45)] flex ${
                  labelAbove ? 'flex-col-reverse' : 'flex-col'
                } items-center justify-center gap-1.5 group`}
              >
                {showHotspotHints && (
                  <>
                    <span className="w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-stone-950 shadow-[0_0_10px_rgba(251,191,36,0.95)] group-hover:scale-125 group-hover:bg-sky-300 transition-all shrink-0" />
                    <span className="px-2.5 py-0.5 rounded-full bg-stone-950/90 border border-amber-400/80 text-amber-100 font-display text-[11px] md:text-xs font-bold whitespace-nowrap shadow-lg group-hover:scale-105 group-hover:bg-sky-950/95 group-hover:border-sky-300 group-hover:text-sky-100 transition-all">
                      {hero.name}
                    </span>
                  </>
                )}
              </a>
            );
          })}

          {/* 4. GAMBLER HOTSPOT (DICE ROLLER IFRAME) */}
          <a
            href={buildHash('tavern', ['kauliukai'])}
            draggable={false}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              openDiceRoller();
            }}
            onMouseEnter={() => setHoveredLabel('Lošėjas — Mesti kauliukus')}
            onMouseLeave={() => setHoveredLabel(null)}
            style={{
              left: '77%',
              top: '65%',
              width: '22%',
              height: '34%',
            }}
            aria-label="Lošėjas — Kauliukų metimas"
            className="no-underline absolute z-20 rounded-2xl cursor-pointer transition-all duration-300 hover:bg-emerald-400/15 hover:ring-2 hover:ring-emerald-300/80 hover:shadow-[0_0_25px_rgba(52,211,153,0.45)] flex flex-col items-center justify-center gap-1.5 group"
          >
            {showHotspotHints && (
              <>
                <span className="w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-stone-950 shadow-[0_0_10px_rgba(251,191,36,0.95)] group-hover:scale-125 group-hover:bg-emerald-300 transition-all shrink-0" />
                <span className="px-2.5 py-0.5 rounded-full bg-stone-950/90 border border-amber-400/80 text-amber-100 font-display text-[11px] md:text-xs font-bold whitespace-nowrap shadow-lg group-hover:scale-105 group-hover:bg-emerald-950/95 group-hover:border-emerald-300 group-hover:text-emerald-100 transition-all">
                  Lošėjas
                </span>
              </>
            )}
          </a>
        </>
      )}
    >
      {/* Top Left Header & Hints Toggle */}
      <div className="absolute top-3 left-3 right-16 sm:top-4 sm:left-4 sm:right-auto z-30 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 pointer-events-none">
        <div className="pointer-events-auto px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-stone-950/85 border border-amber-700/60 backdrop-blur-md shadow-lg max-w-full">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <Beer className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0" />
            <div className="min-w-0">
              <h1 className="font-display text-sm sm:text-base md:text-lg font-bold text-amber-200 leading-tight truncate">
                Smuklė „Juodasis Lokys“
              </h1>
              <p className="text-[11px] sm:text-xs text-amber-400/80 leading-snug">
                <span className="hidden sm:inline">
                  Kalbėkitės su smuklininku, spauskite ant maisto arba kalbinkite herojus prie stalo
                </span>
                <span className="sm:hidden">
                  Slinkite salę arba rinkitės veiksmą apačioje
                </span>
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowHotspotHints((prev) => !prev)}
          className="pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-stone-900/85 hover:bg-stone-800 border border-amber-700/50 text-amber-200 text-[11px] sm:text-xs font-display tracking-wider uppercase transition-all shadow-md"
        >
          <Eye className="w-3.5 h-3.5 text-amber-400" />
          {showHotspotHints ? 'Slėpti žymeklius' : 'Rodyti žymeklius'}
        </button>
      </div>

      {/* Desktop Hover Tooltip Banner */}
      {hoveredLabel && !keeperDialogOpen && !selectedHero && !diceRollerOpen && (
        <div className="hidden md:block pointer-events-none fixed bottom-24 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-full bg-stone-950/90 border border-amber-500/70 text-amber-100 text-xs md:text-sm font-semibold shadow-xl">
          {hoveredLabel}
        </div>
      )}

      {/* Mobile Bottom Quick-Access Bar (Smuklininkas, Herojai, Išeiti) */}
      {!anyDialogOpen && (
        <nav
          aria-label="Smuklės veiksmai"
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
            onClick={openKeeperDialog}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-amber-950/70 active:bg-amber-800/80 border border-amber-500/50 text-amber-100 font-display text-xs font-bold whitespace-nowrap"
          >
            <Utensils className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Smuklininkas</span>
          </button>
          <button
            type="button"
            onClick={() => handleHeroClick(TAVERN_HEROES[0])}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-sky-950/70 active:bg-sky-800/80 border border-sky-400/50 text-sky-100 font-display text-xs font-bold whitespace-nowrap"
          >
            <Users className="w-3.5 h-3.5 text-sky-300 shrink-0" />
            <span>Herojai</span>
          </button>
          <button
            type="button"
            onClick={openDiceRoller}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-950/70 active:bg-emerald-800/80 border border-emerald-400/50 text-emerald-100 font-display text-xs font-bold whitespace-nowrap"
          >
            <Dices className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <span>Kauliukai</span>
          </button>
        </nav>
      )}

      {/* SHOPKEEPER DIALOGUE (Prototype I Shield Design) */}
      {keeperDialogOpen && (
        <KeeperDialogueWindow
          menu={keeperMenu}
          setMenu={setKeeperMenuAndRoute}
          selectedItem={selectedItem}
          setSelectedItem={handleSelectItem}
          randomTipItem={randomTipItem}
          onPickRandomTip={pickRandomTip}
          buyableItems={buyableItems}
          lodgingServices={lodgingServices}
          onClose={closeAllDialogs}
        />
      )}

      {/* HEROES DIALOGUE (Prototype I Shield Design) */}
      {selectedHero && (
        <HeroDialogueWindow
          hero={selectedHero}
          onSelectHero={handleHeroClick}
          heroMode={heroMode}
          onSelectMode={handleHeroModeChange}
          selectedTopic={selectedHeroTopic}
          onSelectTopic={handleHeroTopicSelect}
          onClose={closeAllDialogs}
        />
      )}

      {/* GAMBLER DICE ROLLER IFRAME MODAL */}
      {diceRollerOpen && <DiceRollerModal onClose={closeAllDialogs} />}

      {/* Desktop Bottom middle 3/7ths Exit Zone — only appears when all menus/dialogs are closed */}
      <ExitZone onExit={onExit} disabled={anyDialogOpen} />
    </PanoramicScene>
  );
};
