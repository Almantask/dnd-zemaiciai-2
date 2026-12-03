import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Sparkles, X } from 'lucide-react';
import { ShopItem, TavernHero, HeroTopic } from '../types';
import { TAVERN_ITEMS, TAVERN_KEEPER } from '../data/tavernData';
import { TAVERN_HEROES } from '../data/heroesData';
import { NpcAdvisorPanel } from './NpcAdvisorPanel';
import {
  getTavernHeroAdvice,
  getTavernKeeperAdvice,
} from '../data/tavernAdvisorData';

export type KeeperMenuState = 'root' | 'pirkti' | 'paslaugos' | 'patarejas' | 'patarimas';

// LIFO stack of mounted ShieldDialogFrame close handlers so Escape closes only the topmost dialog
const shieldEscapeStack: Array<() => void> = [];
let shieldEscapeListenerAttached = false;

function handleGlobalShieldEscape(e: KeyboardEvent) {
  if (e.key !== 'Escape' || e.defaultPrevented) return;
  const topClose = shieldEscapeStack[shieldEscapeStack.length - 1];
  if (topClose) {
    e.preventDefault();
    topClose();
  }
}

/* ============================================================================
 * REUSABLE PROTOTYPE I ("KAUSTYTAS SKYDAS" / CHAMFERED SHIELD) FRAME
 * ========================================================================== */
interface ShieldDialogFrameProps {
  titlePlaque: string;
  subtitlePlaque?: string;
  onClose: () => void;
  position?: 'bottom' | 'center';
  maxWidthClass?: string;
  zIndexClass?: string;
  children: React.ReactNode;
}

export const ShieldDialogFrame: React.FC<ShieldDialogFrameProps> = ({
  titlePlaque,
  subtitlePlaque,
  onClose,
  position = 'bottom',
  maxWidthClass = 'max-w-4xl',
  zIndexClass = 'z-40',
  children,
}) => {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const handler = () => onCloseRef.current();
    shieldEscapeStack.push(handler);
    if (!shieldEscapeListenerAttached) {
      window.addEventListener('keydown', handleGlobalShieldEscape);
      shieldEscapeListenerAttached = true;
    }
    return () => {
      const idx = shieldEscapeStack.lastIndexOf(handler);
      if (idx >= 0) shieldEscapeStack.splice(idx, 1);
      if (shieldEscapeStack.length === 0 && shieldEscapeListenerAttached) {
        window.removeEventListener('keydown', handleGlobalShieldEscape);
        shieldEscapeListenerAttached = false;
      }
    };
  }, []);

  const frameCut =
    'polygon(22px 0, calc(100% - 22px) 0, 100% 22px, 100% calc(100% - 22px), calc(100% - 22px) 100%, 22px 100%, 0 calc(100% - 22px), 0 22px)';
  const innerCut =
    'polygon(19px 0, calc(100% - 19px) 0, 100% 19px, 100% calc(100% - 19px), calc(100% - 19px) 100%, 19px 100%, 0 calc(100% - 19px), 0 19px)';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={titlePlaque}
      className={`fixed inset-0 ${zIndexClass} flex ${
        position === 'bottom' ? 'items-end pb-3 sm:pb-8' : 'items-center'
      } justify-center p-2.5 sm:p-4 bg-black/45 sm:bg-transparent`}
      onClick={onClose}
    >
      <div
        className={`relative w-full ${maxWidthClass} animate-fadeIn`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Overlapping top-left nameplate, sitting on the border */}
        <div className="absolute -top-[16px] sm:-top-[18px] left-5 sm:left-10 z-30 max-w-[calc(100%-5.5rem)] px-3.5 sm:px-5 py-1 bg-[#e8894a] border-[3px] border-[#1a120c] truncate">
          <span className="font-display font-extrabold text-sm sm:text-lg text-[#1a120c] tracking-wide">
            {titlePlaque}
          </span>
          {subtitlePlaque && (
            <span className="hidden sm:inline ml-2 font-serif text-xs font-bold text-[#3b1d06]">
              • {subtitlePlaque}
            </span>
          )}
        </div>

        {/* Crisp Close Button sitting on the top-right border */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Uždaryti langą"
          className="absolute -top-[15px] right-5 sm:right-9 z-30 w-8 h-8 flex items-center justify-center bg-[#231912] hover:bg-[#3a281a] border-2 border-[#c8c2b8] text-amber-200 hover:text-amber-50 transition-colors cursor-pointer shadow-md"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Metal border only. The fill is black at 80% with a blur, so the scene stays visible underneath. */}
        <div
          className="relative p-[4px] sm:p-[5px] bg-[#c8c2b8]"
          style={{ clipPath: frameCut }}
        >
          <div
            className="relative bg-black/85 sm:bg-black/80 backdrop-blur-md px-4 sm:px-10 pt-7 sm:pt-8 pb-5 sm:pb-6 text-[#f4efe4] max-h-[82dvh] sm:max-h-[78vh] overflow-y-auto"
            style={{ clipPath: innerCut }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * REUSABLE CHEVRON OPTION BUTTON ("❯ Option")
 * ========================================================================== */
interface ShieldOptionProps {
  label: string;
  rightBadge?: string;
  active?: boolean;
  onMouseEnter?: () => void;
  onClick: () => void;
  size?: 'lg' | 'md' | 'sm';
  muted?: boolean;
}

export const ShieldOption: React.FC<ShieldOptionProps> = ({
  label,
  rightBadge,
  active = false,
  onMouseEnter,
  onClick,
  size = 'lg',
  muted = false,
}) => {
  const textSizeClass =
    size === 'lg'
      ? 'text-lg sm:text-xl md:text-2xl'
      : size === 'md'
      ? 'text-base md:text-lg'
      : 'text-sm md:text-base';

  return (
    <button
      type="button"
      onMouseEnter={onMouseEnter}
      onClick={onClick}
      className="w-full text-left flex items-center justify-between gap-2.5 sm:gap-3 py-2 sm:py-1.5 group transition-all"
    >
      <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 min-w-0">
        <span
          className={`font-display font-bold text-base sm:text-lg md:text-xl transition-all duration-150 shrink-0 mt-0.5 sm:mt-0 ${
            active
              ? 'opacity-100 translate-x-0 text-[#fef08a] drop-shadow-[0_0_8px_rgba(254,240,138,0.9)]'
              : 'opacity-40 sm:opacity-0 sm:-translate-x-2 text-stone-500 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#fef08a]'
          }`}
        >
          ❯
        </span>
        <span
          className={`font-serif ${textSizeClass} tracking-wide leading-snug break-words transition-all duration-150 ${
            active
              ? 'text-[#fef08a] italic font-bold drop-shadow-[0_0_10px_rgba(254,240,138,0.45)]'
              : muted
              ? 'text-stone-400 hover:text-[#fef08a] italic'
              : 'text-[#b8afa1] font-semibold group-hover:text-[#fef08a] group-hover:italic'
          }`}
        >
          {label}
        </span>
      </div>

      {rightBadge && (
        <span
          className={`ml-2 sm:ml-3 text-xs md:text-sm font-display font-bold shrink-0 transition-colors ${
            active
              ? 'text-[#fef08a]'
              : 'text-amber-500/80 group-hover:text-[#fef08a]'
          }`}
        >
          {rightBadge}
        </span>
      )}
    </button>
  );
};

/* ============================================================================
 * TAVERNKEEPER DIALOGUE WINDOW (PROTOTYPE I)
 * ========================================================================== */
interface KeeperDialogueProps {
  menu: KeeperMenuState;
  setMenu: (m: KeeperMenuState) => void;
  selectedItem: ShopItem | null;
  setSelectedItem: (item: ShopItem | null) => void;
  randomTipItem: ShopItem | null;
  onPickRandomTip: () => void;
  buyableItems: ShopItem[];
  lodgingServices: ShopItem[];
  onClose: () => void;
}

export const KeeperDialogueWindow: React.FC<KeeperDialogueProps> = ({
  menu,
  setMenu,
  selectedItem,
  setSelectedItem,
  randomTipItem,
  onPickRandomTip,
  buyableItems,
  lodgingServices,
  onClose,
}) => {
  const [hoveredOption, setHoveredOption] = useState<string | null>('pirkti');

  const itemsById = useMemo(
    () => new Map(TAVERN_ITEMS.map((item) => [item.id, item])),
    []
  );

  return (
    <ShieldDialogFrame
      titlePlaque="Butigeidis"
      subtitlePlaque={TAVERN_KEEPER.role}
      onClose={onClose}
      position="bottom"
      maxWidthClass={menu === 'patarejas' ? 'max-w-5xl' : 'max-w-4xl'}
    >
      {/* ROOT 3-OPTION MENU */}
      {menu === 'root' && !selectedItem && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left: Clean Chevron Menu Options */}
          <div className="md:col-span-6 space-y-2 pl-1 md:pl-4">
            <ShieldOption
              label="Pirkti (Maistas, gėrimai, atsargos)"
              active={hoveredOption === 'pirkti'}
              onMouseEnter={() => setHoveredOption('pirkti')}
              onClick={() => setMenu('pirkti')}
            />
            <ShieldOption
              label="Paslaugos (Nakvynė ir pirtis)"
              active={hoveredOption === 'paslaugos'}
              onMouseEnter={() => setHoveredOption('paslaugos')}
              onClick={() => setMenu('paslaugos')}
            />
            <ShieldOption
              label="✦ Patarimas pagal tavo lygį ir klasę"
              rightBadge="1–20 l."
              active={hoveredOption === 'patarejas'}
              onMouseEnter={() => setHoveredOption('patarejas')}
              onClick={() => setMenu('patarejas')}
            />
            <ShieldOption
              label="Atsitiktinis patarimas"
              active={hoveredOption === 'patarimas'}
              onMouseEnter={() => setHoveredOption('patarimas')}
              onClick={onPickRandomTip}
            />
            <ShieldOption
              label="Nieko nereikia (Uždaryti)"
              active={hoveredOption === 'iseiti'}
              onMouseEnter={() => setHoveredOption('iseiti')}
              onClick={onClose}
              muted
            />
          </div>

          {/* Right: Spoken Greeting Quote */}
          <div className="md:col-span-6 border-t md:border-t-0 md:border-l border-amber-700/30 pt-4 md:pt-0 md:pl-6">
            <p className="text-amber-100/90 italic text-lg leading-relaxed">
              „{TAVERN_KEEPER.greeting}“
            </p>
          </div>
        </div>
      )}

      {/* SUBMENU: PIRKTI OR PASLAUGOS LIST */}
      {(menu === 'pirkti' || menu === 'paslaugos') && !selectedItem && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700/80 pb-2">
            <div className="flex items-center gap-4">
              <span className="font-display text-sm uppercase tracking-widest text-amber-400 font-bold">
                {menu === 'pirkti'
                  ? 'Smuklės prekės (Pirkti)'
                  : 'Nakvynė ir pirtis (Paslaugos)'}
              </span>
              <button
                onClick={() =>
                  setMenu(menu === 'pirkti' ? 'paslaugos' : 'pirkti')
                }
                className="text-xs font-display uppercase tracking-wider text-stone-400 hover:text-[#fef08a] transition-colors"
              >
                [Perjungti į: {menu === 'pirkti' ? 'Paslaugos' : 'Pirkti'}]
              </button>
            </div>
            <button
              onClick={() => setMenu('root')}
              className="text-sm text-[#fef08a] hover:underline font-serif italic"
            >
              ‹ Atgal į pagrindinį meniu
            </button>
          </div>

          <div className="grid grid-cols-1 gap-y-1">
            {(menu === 'pirkti' ? buyableItems : lodgingServices).map((item) => (
              <ShieldOption
                key={item.id}
                size="md"
                label={item.name}
                rightBadge={item.price}
                active={hoveredOption === item.id}
                onMouseEnter={() => setHoveredOption(item.id)}
                onClick={() => setSelectedItem(item)}
              />
            ))}
          </div>
        </div>
      )}

      {/* SUBMENU: LEVEL & CLASS ADVISOR */}
      {menu === 'patarejas' && !selectedItem && (
        <NpcAdvisorPanel
          idPrefix="tavern-keeper-advisor"
          headerTitle="Smuklininko Butigeidžio patarimas pagal tavo lygį ir klasę"
          onBack={() => setMenu('root')}
          classContextMode="general"
          getAdvice={getTavernKeeperAdvice}
          itemsHeading="Rekomenduojamos smuklės prekės ir nakvynė (paspausk norėdamas peržiūrėti):"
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

      {/* SUBMENU: RANDOM PATARIMAS */}
      {menu === 'patarimas' && randomTipItem && !selectedItem && (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-stone-700/80 pb-2">
            <span className="font-display text-sm uppercase tracking-widest text-amber-400 font-bold">
              Atsitiktinis patarimas • {randomTipItem.name} ({randomTipItem.price})
            </span>
            <button
              onClick={() => setMenu('root')}
              className="text-sm text-[#fef08a] hover:underline font-serif italic"
            >
              ‹ Atgal į pagrindinį meniu
            </button>
          </div>

          <p className="text-xl text-[#fef08a] italic leading-relaxed">
            {randomTipItem.shopkeeperComment}
          </p>
          <p className="text-sm md:text-base text-stone-300">
            <strong className="text-amber-300">Kada naudoti:</strong>{' '}
            {randomTipItem.whenToUse}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-stone-800">
            <ShieldOption
              size="md"
              label="Kitas atsitiktinis patarimas"
              active={hoveredOption === 'next-tip'}
              onMouseEnter={() => setHoveredOption('next-tip')}
              onClick={onPickRandomTip}
            />
            <ShieldOption
              size="md"
              label="Žiūrėti šio daikto statistiką"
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

      {/* SELECTED ITEM DETAILS */}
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
            <div className="flex items-center gap-4">
              <span className="px-3 py-0.5 rounded bg-amber-950 border border-amber-400 text-[#fef08a] font-display text-sm font-bold">
                Kaina: {selectedItem.price}
              </span>
              <button
                onClick={() => setSelectedItem(null)}
                className="text-sm text-[#fef08a] hover:underline font-serif italic"
              >
                ‹ Grįžti į sąrašą
              </button>
            </div>
          </div>

          <p className="text-amber-200 italic text-base md:text-lg">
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
                Vizualus aprašymas
              </div>
              <p className="text-stone-200 leading-relaxed">
                {selectedItem.visualDescription}
              </p>
            </div>
            <div className="p-3 rounded bg-black/40 border border-stone-700/80">
              <div className="text-xs font-display uppercase text-amber-400 font-bold mb-1">
                Statistika ir efektas
              </div>
              <p className="text-stone-200 leading-relaxed">
                {selectedItem.statsAndEffects}
              </p>
            </div>
            <div className="p-3 rounded bg-black/40 border border-stone-700/80">
              <div className="text-xs font-display uppercase text-amber-400 font-bold mb-1">
                Kada ir kaip geriausia naudoti
              </div>
              <p className="text-stone-200 leading-relaxed">{selectedItem.whenToUse}</p>
            </div>
          </div>
        </div>
      )}
    </ShieldDialogFrame>
  );
};

/* ============================================================================
 * TAVERN HEROES DIALOGUE WINDOW (PROTOTYPE I)
 * ========================================================================== */
export type HeroDialogueMode = 'temos' | 'patarejas';

interface HeroDialogueProps {
  hero: TavernHero;
  onSelectHero: (h: TavernHero) => void;
  heroMode?: HeroDialogueMode;
  onSelectMode?: (mode: HeroDialogueMode) => void;
  selectedTopic: HeroTopic | null;
  onSelectTopic: (t: HeroTopic | null) => void;
  onClose: () => void;
}

export const HeroDialogueWindow: React.FC<HeroDialogueProps> = ({
  hero,
  onSelectHero,
  heroMode: controlledMode,
  onSelectMode,
  selectedTopic,
  onSelectTopic,
  onClose,
}) => {
  const [hoveredTopicId, setHoveredTopicId] = useState<string | null>(
    hero.topics[0]?.id ?? null
  );
  const [internalMode, setInternalMode] = useState<HeroDialogueMode>('patarejas');
  const heroMode = controlledMode ?? internalMode;
  const setHeroMode = (mode: HeroDialogueMode) => {
    if (onSelectMode) {
      onSelectMode(mode);
    } else {
      setInternalMode(mode);
    }
  };

  return (
    <ShieldDialogFrame
      titlePlaque={hero.name}
      subtitlePlaque={hero.classTitle}
      onClose={onClose}
      position="bottom"
      maxWidthClass="max-w-5xl"
    >
      {/* Top Bar: Switch between heroes sitting at the table + mode toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 mb-4 border-b border-stone-700/80">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-display uppercase tracking-wider text-stone-400">
            Herojai prie stalo:
          </span>
          {TAVERN_HEROES.map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => onSelectHero(h)}
              className={`px-3 py-1 rounded font-display text-xs font-bold transition-all cursor-pointer ${
                h.id === hero.id
                  ? 'bg-amber-500/25 border border-[#fef08a] text-[#fef08a]'
                  : 'bg-black/35 border border-stone-700 text-stone-300 hover:border-amber-400/60 hover:text-amber-100'
              }`}
            >
              {h.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setHeroMode('patarejas')}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded font-display text-xs font-bold transition-all cursor-pointer ${
              heroMode === 'patarejas'
                ? 'bg-sky-500/25 border border-sky-300 text-sky-100 shadow-[0_0_12px_rgba(56,189,248,0.3)]'
                : 'bg-black/35 border border-stone-700 text-stone-300 hover:border-sky-400/60 hover:text-sky-100'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-300" />
            Patarimas tau (Pagal lygį ir klasę)
          </button>
          <button
            type="button"
            onClick={() => setHeroMode('temos')}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded font-display text-xs font-bold transition-all cursor-pointer ${
              heroMode === 'temos'
                ? 'bg-amber-500/25 border border-[#fef08a] text-[#fef08a]'
                : 'bg-black/35 border border-stone-700 text-stone-300 hover:border-amber-400/60 hover:text-amber-100'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Bendros temos
          </button>
        </div>
      </div>

      {heroMode === 'patarejas' ? (
        <NpcAdvisorPanel
          idPrefix={`tavern-hero-${hero.id}-advisor`}
          classContextMode="general"
          getAdvice={(cls, lv) => getTavernHeroAdvice(hero.id, cls, lv)}
          tipsHeading={`${hero.name} pataria tavo veikėjui:`}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left: Clean Chevron Topic Choices */}
        <div className="md:col-span-5 space-y-1.5 border-b md:border-b-0 md:border-r border-stone-700/70 pb-4 md:pb-0 md:pr-4">
          <div className="text-xs font-display uppercase tracking-widest text-amber-400 font-bold mb-2">
            Pasirinkite temą:
          </div>
          {hero.topics.map((topic) => {
            const active =
              selectedTopic?.id === topic.id || hoveredTopicId === topic.id;
            return (
              <ShieldOption
                key={topic.id}
                size="md"
                label={topic.title}
                active={active}
                onMouseEnter={() => setHoveredTopicId(topic.id)}
                onClick={() => onSelectTopic(topic)}
              />
            );
          })}

          <div className="pt-2">
            <ShieldOption
              size="md"
              label="Atsisveikinti (Uždaryti)"
              active={hoveredTopicId === 'close'}
              onMouseEnter={() => setHoveredTopicId('close')}
              onClick={onClose}
              muted
            />
          </div>
        </div>

        {/* Right: Selected Topic Advice */}
        <div className="md:col-span-7 space-y-3">
          <p className="text-amber-200/90 italic text-base leading-relaxed">
            {hero.greeting}
          </p>
          {selectedTopic && (
            <div className="space-y-2.5 pt-2 border-t border-stone-700/80">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-base md:text-lg font-bold text-[#fef08a]">
                  {selectedTopic.title}
                </h4>
                <span className="text-xs font-display uppercase tracking-wider text-amber-400 font-bold">
                  {selectedTopic.category}
                </span>
              </div>
              <p className="text-xs md:text-sm text-stone-300 italic">
                {selectedTopic.summary}
              </p>
              <ul className="space-y-2 text-sm md:text-base text-stone-100 leading-relaxed">
                {selectedTopic.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#fef08a] font-bold">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
              {selectedTopic.placeholderNote &&
                !/^\[Šablonas/i.test(selectedTopic.placeholderNote.trim()) && (
                  <div className="text-xs text-stone-400 italic pt-1">
                    {selectedTopic.placeholderNote}
                  </div>
                )}
            </div>
          )}
        </div>
      </div>
      )}
    </ShieldDialogFrame>
  );
};
