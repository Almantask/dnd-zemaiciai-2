import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Check, Compass, Minus, Plus, Sparkles, Target, AlertTriangle } from 'lucide-react';
import { ArcheryItem, ArcheryTopic } from '../types';
import {
  ADVISOR_CLASSES,
  ARCHERY_INSTRUCTOR,
  ARCHERY_ITEMS,
  ARCHERY_MERCHANT,
  ARCHERY_RULES_TOPICS,
  ARCHERY_TIPS_TOPICS,
  AdvisorClassId,
  formatCopperPrice,
  getArcheryRecommendation,
} from '../data/archeryData';
import { ShieldDialogFrame, ShieldOption } from './DialoguePrototypes';
import { NpcAdvisorPanel } from './NpcAdvisorPanel';
import { useCharacterProfile } from '../context/CharacterProfileContext';

export type ArcheryMerchantMenuState =
  | 'root'
  | 'ginklai'
  | 'saudmenys'
  | 'patarejas'
  | 'patarimas';
export type ArcheryInstructorTab = 'taisykles' | 'patarimai' | 'patarejas';

/* ============================================================================
 * LANKININKAS (ARCHERY MERCHANT) DIALOGUE WINDOW
 * ========================================================================== */
interface ArcheryMerchantDialogueProps {
  menu: ArcheryMerchantMenuState;
  setMenu: (m: ArcheryMerchantMenuState) => void;
  selectedItem: ArcheryItem | null;
  setSelectedItem: (item: ArcheryItem | null) => void;
  randomTipItem: ArcheryItem | null;
  onPickRandomTip: () => void;
  weapons: ArcheryItem[];
  ammoAndCases: ArcheryItem[];
  onClose: () => void;
}

export const ArcheryMerchantDialogueWindow: React.FC<ArcheryMerchantDialogueProps> = ({
  menu,
  setMenu,
  selectedItem,
  setSelectedItem,
  randomTipItem,
  onPickRandomTip,
  weapons,
  ammoAndCases,
  onClose,
}) => {
  const [hoveredOption, setHoveredOption] = useState<string | null>('ginklai');

  const itemsById = useMemo(
    () => new Map(ARCHERY_ITEMS.map((item) => [item.id, item])),
    []
  );

  return (
    <ShieldDialogFrame
      titlePlaque={ARCHERY_MERCHANT.name}
      subtitlePlaque={ARCHERY_MERCHANT.role}
      onClose={onClose}
      position="bottom"
      maxWidthClass={menu === 'patarejas' ? 'max-w-5xl' : 'max-w-4xl'}
    >
      {/* ROOT MENU */}
      {menu === 'root' && !selectedItem && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-6 space-y-2 pl-1 md:pl-4">
            <ShieldOption
              label="Lankai, arbaletai ir nuotoliniai ginklai"
              rightBadge={`${weapons.length} prek.`}
              active={hoveredOption === 'ginklai'}
              onMouseEnter={() => setHoveredOption('ginklai')}
              onClick={() => setMenu('ginklai')}
            />
            <ShieldOption
              label="Strėlės, šaudmenys ir dėklai"
              rightBadge={`${ammoAndCases.length} prek.`}
              active={hoveredOption === 'saudmenys'}
              onMouseEnter={() => setHoveredOption('saudmenys')}
              onClick={() => setMenu('saudmenys')}
            />
            <ShieldOption
              label="✦ Patarimas pagal tavo lygį ir klasę"
              rightBadge="1–20 l."
              active={hoveredOption === 'patarejas'}
              onMouseEnter={() => setHoveredOption('patarejas')}
              onClick={() => setMenu('patarejas')}
            />
            <ShieldOption
              label="Atsitiktinis meistro patarimas"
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

          <div className="md:col-span-6 border-t md:border-t-0 md:border-l border-amber-700/30 pt-4 md:pt-0 md:pl-6 space-y-2.5">
            <p className="text-amber-100/90 italic text-base md:text-lg leading-relaxed">
              „{ARCHERY_MERCHANT.greeting}“
            </p>
            <p className="text-xs text-stone-400">
              Patarimas: jei nežinai, kuris lankas ar arbaletas geriausiai tinka tavo klasei ir lygiui, pasikalbėk su <span className="text-sky-300 font-semibold">Šauliu mokytoju</span> aikštėje.
            </p>
          </div>
        </div>
      )}

      {/* SUBMENU: GINKLAI OR SAUDMENYS */}
      {(menu === 'ginklai' || menu === 'saudmenys') && !selectedItem && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700/80 pb-2">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="font-display text-sm uppercase tracking-widest text-amber-400 font-bold">
                {menu === 'ginklai'
                  ? 'Lankai, arbaletai ir nuotoliniai ginklai'
                  : 'Strėlės, šaudmenys ir dėklai'}
              </span>
              <button
                type="button"
                onClick={() => setMenu(menu === 'ginklai' ? 'saudmenys' : 'ginklai')}
                className="text-xs font-display uppercase tracking-wider text-stone-400 hover:text-[#fef08a] transition-colors"
              >
                [Perjungti į: {menu === 'ginklai' ? 'Šaudmenys ir dėklai' : 'Ginklai'}]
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

          {/* Cultural & Historical Context Note */}
          <p className="text-xs sm:text-sm text-amber-100/80 italic leading-relaxed bg-black/35 border border-amber-800/40 rounded px-3.5 py-2.5">
            {menu === 'ginklai' ? ARCHERY_MERCHANT.weaponsIntro : ARCHERY_MERCHANT.ammoIntro}
          </p>

          <div className="grid grid-cols-1 gap-y-1">
            {(menu === 'ginklai' ? weapons : ammoAndCases).map((item) => (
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
        </div>
      )}

      {/* SUBMENU: LEVEL & CLASS ADVISOR */}
      {menu === 'patarejas' && !selectedItem && (
        <NpcAdvisorPanel
          idPrefix="archery-merchant-advisor"
          headerTitle="Lankininko patarimas pagal tavo lygį ir klasę"
          onBack={() => setMenu('root')}
          classContextMode="ranged"
          getAdvice={(cls, lv) => {
            const rec = getArcheryRecommendation(cls, lv);
            const primaryTotal = rec.items.reduce((sum, entry) => {
              if (entry.roleTag === 'Alternatyva') return sum;
              const it = itemsById.get(entry.itemId);
              return sum + (it ? it.priceCp : 0);
            }, 0);
            return {
              tierTitle: rec.tierTitle,
              budgetBadge: `Pagr. rinkinys: ~${formatCopperPrice(primaryTotal)}`,
              npcQuote: rec.instructorQuote,
              strategySummary: rec.strategySummary,
              watchOutNote: rec.watchOutNote,
              recommendedItems: rec.items,
            };
          }}
          itemsHeading="Rekomenduojami lankai, arbaletai ir šaudmenys (paspausk norėdamas peržiūrėti):"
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
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700/80 pb-2">
            <span className="font-display text-sm uppercase tracking-widest text-amber-400 font-bold">
              Meistro patarimas • {randomTipItem.name} ({randomTipItem.price})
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
            <strong className="text-amber-300">Kada rinktis:</strong> {randomTipItem.whenToUse}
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

      {/* SELECTED ITEM DETAILS */}
      {selectedItem && (
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-700 pb-2">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#fef08a]">
                {selectedItem.name}{' '}
                <span className="text-sm font-normal text-stone-400 italic">
                  ({selectedItem.dndTerm})
                </span>
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="px-3 py-0.5 rounded bg-amber-950 border border-amber-400 text-[#fef08a] font-display text-xs sm:text-sm font-bold">
                Kaina: {selectedItem.price}
              </span>
              <button
                type="button"
                onClick={() => {
                  if (menu !== 'patarejas') {
                    const targetMenu: ArcheryMerchantMenuState =
                      selectedItem.category === 'weapon' ? 'ginklai' : 'saudmenys';
                    setMenu(targetMenu);
                  }
                  setSelectedItem(null);
                }}
                className="text-sm text-[#fef08a] hover:underline font-serif italic"
              >
                {menu === 'patarejas' ? '‹ Grįžti į patarėją' : '‹ Grįžti į sąrašą'}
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
                Žala ir savybės (D&D 5e)
              </div>
              <p className="text-amber-100 font-semibold leading-relaxed">
                {selectedItem.damageAndProperties}
              </p>
            </div>
            <div className="p-3 rounded bg-black/40 border border-stone-700/80">
              <div className="text-xs font-display uppercase text-amber-400 font-bold mb-1">
                Vizualus aprašymas
              </div>
              <p className="text-stone-200 leading-relaxed">{selectedItem.visualDescription}</p>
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
 * ŠAULYS MOKYTOJAS (ARCHERY INSTRUCTOR & LEVEL/CLASS ADVISOR) DIALOGUE WINDOW
 * ========================================================================== */
interface ArcheryInstructorDialogueProps {
  initialTab?: ArcheryInstructorTab;
  activeTab?: ArcheryInstructorTab;
  onSelectTab?: (tab: ArcheryInstructorTab) => void;
  selectedTopic?: ArcheryTopic | null;
  onSelectTopic?: (topic: ArcheryTopic) => void;
  onInspectShopItem: (item: ArcheryItem) => void;
  onClose: () => void;
}

const ROLE_TAG_STYLES: Record<string, string> = {
  Pagrindinis: 'bg-emerald-950/90 border-emerald-400/70 text-emerald-200',
  Alternatyva: 'bg-sky-950/90 border-sky-400/70 text-sky-200',
  Šaudmenys: 'bg-amber-950/90 border-amber-400/70 text-amber-200',
  Įranga: 'bg-stone-800/90 border-stone-400/70 text-stone-200',
  Atsarginis: 'bg-violet-950/90 border-violet-400/70 text-violet-200',
};

export const ArcheryInstructorDialogueWindow: React.FC<ArcheryInstructorDialogueProps> = ({
  initialTab = 'taisykles',
  activeTab: controlledTab,
  onSelectTab,
  selectedTopic: controlledTopic,
  onSelectTopic,
  onInspectShopItem,
  onClose,
}) => {
  const [internalTab, setInternalTab] = useState<ArcheryInstructorTab>(initialTab);
  const [selectedRuleTopic, setSelectedRuleTopic] = useState<ArcheryTopic>(
    ARCHERY_RULES_TOPICS[0]
  );
  const [selectedTipTopic, setSelectedTipTopic] = useState<ArcheryTopic>(ARCHERY_TIPS_TOPICS[0]);

  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = (tab: ArcheryInstructorTab) => {
    if (onSelectTab) {
      onSelectTab(tab);
    } else {
      setInternalTab(tab);
    }
  };

  // Shared interactive advisor state (persisted across all NPCs in town)
  const {
    characterLevel,
    selectedClassId,
    isPersistedInStorage,
    setCharacterLevel,
    setSelectedClassId,
  } = useCharacterProfile();
  const [levelInputText, setLevelInputText] = useState<string>(String(characterLevel));

  useEffect(() => {
    setLevelInputText(String(characterLevel));
  }, [characterLevel]);

  const itemsById = useMemo(() => {
    const map = new Map<string, ArcheryItem>();
    for (const item of ARCHERY_ITEMS) {
      map.set(item.id, item);
    }
    return map;
  }, []);

  const selectedClassInfo = useMemo(
    () => ADVISOR_CLASSES.find((c) => c.id === selectedClassId) ?? ADVISOR_CLASSES[0],
    [selectedClassId]
  );

  const recommendation = useMemo(
    () => getArcheryRecommendation(selectedClassId, characterLevel),
    [selectedClassId, characterLevel]
  );

  const primaryKitTotalCp = useMemo(() => {
    return recommendation.items.reduce((sum, rec) => {
      if (rec.roleTag === 'Alternatyva') return sum;
      const item = itemsById.get(rec.itemId);
      return sum + (item ? item.priceCp : 0);
    }, 0);
  }, [recommendation, itemsById]);

  const applyLevel = (next: number) => {
    const clamped = Math.max(1, Math.min(20, Math.floor(next) || 1));
    setCharacterLevel(clamped);
    setLevelInputText(String(clamped));
  };

  const handleLevelInputChange = (value: string) => {
    setLevelInputText(value);
    const parsed = parseInt(value, 10);
    if (!Number.isNaN(parsed)) {
      setCharacterLevel(Math.max(1, Math.min(20, parsed)));
    }
  };

  const handleLevelInputBlur = () => {
    applyLevel(characterLevel);
  };

  const topics = activeTab === 'taisykles' ? ARCHERY_RULES_TOPICS : ARCHERY_TIPS_TOPICS;
  const fallbackTopic = activeTab === 'taisykles' ? selectedRuleTopic : selectedTipTopic;
  const activeTopic =
    controlledTopic && topics.some((t) => t.id === controlledTopic.id)
      ? controlledTopic
      : fallbackTopic;
  const setActiveTopic = (topic: ArcheryTopic) => {
    if (activeTab === 'taisykles') {
      setSelectedRuleTopic(topic);
    } else {
      setSelectedTipTopic(topic);
    }
    onSelectTopic?.(topic);
  };

  return (
    <ShieldDialogFrame
      titlePlaque={ARCHERY_INSTRUCTOR.name}
      subtitlePlaque={ARCHERY_INSTRUCTOR.role}
      onClose={onClose}
      position="bottom"
      maxWidthClass="max-w-5xl"
    >
      {/* Top Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-stone-700/80">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('taisykles')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-display text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'taisykles'
                ? 'bg-amber-500/25 border border-[#fef08a] text-[#fef08a]'
                : 'bg-black/35 border border-stone-700 text-stone-300 hover:border-amber-400/60 hover:text-amber-100'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Šaudymo taisyklės
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('patarimai')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-display text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'patarimai'
                ? 'bg-amber-500/25 border border-[#fef08a] text-[#fef08a]'
                : 'bg-black/35 border border-stone-700 text-stone-300 hover:border-amber-400/60 hover:text-amber-100'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            Patarimai šauliui
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('patarejas')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-display text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'patarejas'
                ? 'bg-sky-500/25 border border-sky-300 text-sky-100 shadow-[0_0_12px_rgba(56,189,248,0.3)]'
                : 'bg-black/35 border border-stone-700 text-stone-300 hover:border-sky-400/60 hover:text-sky-100'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-300" />
            Ką pirkti? (Pagal lygį ir klasę)
          </button>
        </div>
      </div>

      {/* TAB 1 & 2: RULES OR TIPS */}
      {(activeTab === 'taisykles' || activeTab === 'patarimai') && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 space-y-1.5 border-b md:border-b-0 md:border-r border-stone-700/70 pb-4 md:pb-0 md:pr-4">
            <div className="text-xs font-display uppercase tracking-widest text-amber-400 font-bold mb-2">
              {activeTab === 'taisykles' ? 'Pasirinkite taisyklę:' : 'Pasirinkite patarimą:'}
            </div>
            {topics.map((topic) => (
              <ShieldOption
                key={topic.id}
                size="md"
                label={topic.title}
                active={activeTopic.id === topic.id}
                onClick={() => setActiveTopic(topic)}
              />
            ))}

            <div className="pt-2 border-t border-stone-800/80">
              <ShieldOption
                size="md"
                label="Ką man pirkti pagal lygį ir klasę?"
                onClick={() => setActiveTab('patarejas')}
              />
              <ShieldOption
                size="md"
                label="Atsisveikinti (Uždaryti)"
                onClick={onClose}
                muted
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-3">
            <p className="text-amber-200/90 italic text-sm md:text-base leading-relaxed">
              „{ARCHERY_INSTRUCTOR.greeting}“
            </p>
            <div className="space-y-2.5 pt-2 border-t border-stone-700/80">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-base md:text-lg font-bold text-[#fef08a]">
                  {activeTopic.title}
                </h4>
                <span className="text-xs font-display uppercase tracking-wider text-amber-400 font-bold">
                  {activeTopic.category}
                </span>
              </div>
              <p className="text-xs md:text-sm text-stone-300 italic">{activeTopic.summary}</p>
              <ul className="space-y-2 text-sm md:text-base text-stone-100 leading-relaxed">
                {activeTopic.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#fef08a] font-bold shrink-0">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: INTERACTIVE LEVEL & CLASS BUYING ADVISOR */}
      {activeTab === 'patarejas' && (
        <div className="space-y-4">
          {/* Inputs Row: Level (1-20) + Class Selector */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 p-3.5 rounded-lg bg-black/45 border border-amber-700/45">
            <div className="md:col-span-4 space-y-1.5">
              <label
                htmlFor="archery-advisor-level"
                className="block text-xs font-display uppercase tracking-wider text-amber-400 font-bold"
              >
                Tavo veikėjo lygis (1–20)
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => applyLevel(characterLevel - 1)}
                  disabled={characterLevel <= 1}
                  aria-label="Sumažinti lygį"
                  className="w-9 h-9 rounded bg-stone-900 hover:bg-stone-800 disabled:opacity-40 border border-stone-600 flex items-center justify-center text-amber-200 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  id="archery-advisor-level"
                  type="number"
                  min={1}
                  max={20}
                  value={levelInputText}
                  onChange={(e) => handleLevelInputChange(e.target.value)}
                  onBlur={handleLevelInputBlur}
                  className="w-20 h-9 px-2 text-center rounded bg-stone-950 border border-amber-500/70 text-[#fef08a] font-display text-lg font-bold focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <button
                  type="button"
                  onClick={() => applyLevel(characterLevel + 1)}
                  disabled={characterLevel >= 20}
                  aria-label="Padidinti lygį"
                  className="w-9 h-9 rounded bg-stone-900 hover:bg-stone-800 disabled:opacity-40 border border-stone-600 flex items-center justify-center text-amber-200 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="md:col-span-8 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="archery-advisor-class"
                  className="block text-xs font-display uppercase tracking-wider text-amber-400 font-bold"
                >
                  Pasirink klasę (D&D 5e · Žemaitija 1398)
                </label>
                {isPersistedInStorage && (
                  <span
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-display font-bold uppercase tracking-wider border bg-emerald-950/70 border-emerald-500/45 text-emerald-300"
                    title="Tavo pasirinktas lygis ir klasė išsaugoti naršyklėje (localStorage) ir galioja pas visus miestelio NPC"
                  >
                    <Check className="w-3 h-3" />
                    Įsiminta naršyklėje
                  </span>
                )}
              </div>
              <select
                id="archery-advisor-class"
                value={selectedClassId}
                onChange={(e) => setSelectedClassId(e.target.value as AdvisorClassId)}
                className="w-full h-9 px-3 rounded bg-stone-950 border border-amber-500/70 text-amber-100 font-serif text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
              >
                {ADVISOR_CLASSES.map((cls) => (
                  <option key={cls.id} value={cls.id} className="bg-stone-950 text-amber-100">
                    {cls.ltLabel} — {cls.balticRole}
                  </option>
                ))}
              </select>
              <div className="text-[11px] sm:text-xs text-stone-300">
                <span className="text-amber-400/90 font-semibold">Įgūdžiai (Proficiency):</span>{' '}
                {selectedClassInfo.proficiencyLabel}
              </div>
            </div>
          </div>

          {/* Instructor Advice Summary */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-display uppercase tracking-wider text-sky-300 font-bold">
                <Target className="w-4 h-4 shrink-0" />
                <span>{recommendation.tierTitle}</span>
              </div>
              <span className="px-3 py-0.5 rounded bg-amber-950/80 border border-amber-500/60 text-[#fef08a] font-display text-xs font-bold">
                Pagr. rinkinys: ~{formatCopperPrice(primaryKitTotalCp)}
              </span>
            </div>

            <p className="text-amber-200 italic text-sm sm:text-base leading-relaxed">
              {recommendation.instructorQuote}
            </p>

            <p className="text-sm text-stone-200 leading-relaxed">
              {recommendation.strategySummary}
            </p>

            <div className="flex items-start gap-2.5 p-2.5 sm:p-3 rounded bg-amber-950/35 border border-amber-600/50 text-xs sm:text-sm text-amber-100/90">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-display font-bold uppercase text-amber-300 mr-1.5">
                  Svarbi pastaba:
                </span>
                {recommendation.watchOutNote}
              </div>
            </div>
          </div>

          {/* Recommended Shop Items */}
          <div className="space-y-2">
            <div className="text-xs font-display uppercase tracking-widest text-amber-400 font-bold">
              Rekomenduojamos prekės pas Lankininką (paspausk norėdamas peržiūrėti):
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {recommendation.items.map((rec) => {
                const item = itemsById.get(rec.itemId);
                if (!item) return null;
                return (
                  <button
                    key={`${rec.itemId}-${rec.roleTag}`}
                    type="button"
                    onClick={() => onInspectShopItem(item)}
                    className="text-left p-3 rounded bg-black/45 hover:bg-amber-950/45 border border-stone-700/80 hover:border-amber-400/80 transition-all group"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-display font-bold uppercase border ${
                            ROLE_TAG_STYLES[rec.roleTag] ?? ROLE_TAG_STYLES['Įranga']
                          }`}
                        >
                          {rec.roleTag}
                        </span>
                        <span className="font-display text-sm font-bold text-[#fef08a] group-hover:underline">
                          {item.name}
                        </span>
                      </div>
                      <span className="text-xs font-display font-bold text-amber-300 shrink-0">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-xs text-stone-300 leading-snug">{rec.reason}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </ShieldDialogFrame>
  );
};
