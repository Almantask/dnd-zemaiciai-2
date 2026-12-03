import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Check, Compass, Minus, Plus, Sparkles } from 'lucide-react';
import {
  ADVISOR_CLASSES,
  AdvisorClassId,
  AdvisorClassOption,
  NpcAdviceResult,
  RecommendedShopEntry,
} from '../data/advisorTypes';
import { useCharacterProfile } from '../context/CharacterProfileContext';

export interface ResolvedRecommendedItem {
  entry: RecommendedShopEntry;
  name: string;
  price: string;
  onSelect: () => void;
}

interface NpcAdvisorPanelProps {
  /** Header label shown in the top bar (if header is rendered) */
  headerTitle?: string;
  /** Back button handler; omit to hide the top bar (e.g., when embedded inside tabs) */
  onBack?: () => void;
  backLabel?: string;
  /** Which class context line to show under the class dropdown */
  classContextMode?: 'armor_weapon' | 'magic' | 'ranged' | 'general';
  /** Pure function returning advice for the selected class & level */
  getAdvice: (classId: AdvisorClassId, level: number) => NpcAdviceResult;
  /** Optional resolver that maps RecommendedShopEntry -> displayable clickable shop card */
  resolveItem?: (entry: RecommendedShopEntry) => ResolvedRecommendedItem | null;
  /** Heading above recommended items grid */
  itemsHeading?: string;
  /** Heading above tactical tips list */
  tipsHeading?: string;
  /** Unique id prefix for form labels */
  idPrefix: string;
  /** Optional light-parchment theme for CharacterCreationView */
  theme?: 'dark' | 'parchment';
}

const ROLE_TAG_STYLES_DARK: Record<string, string> = {
  Pagrindinis: 'bg-emerald-950/90 border-emerald-400/70 text-emerald-200',
  Būtina: 'bg-emerald-950/90 border-emerald-400/70 text-emerald-200',
  Šarvai: 'bg-amber-950/90 border-amber-400/70 text-amber-200',
  Ginklas: 'bg-rose-950/90 border-rose-400/70 text-rose-200',
  Skydas: 'bg-amber-950/90 border-amber-400/70 text-amber-200',
  Magiškas: 'bg-cyan-950/90 border-cyan-300/80 text-cyan-100',
  Fokusas: 'bg-indigo-950/90 border-indigo-400/70 text-indigo-200',
  Talismanas: 'bg-cyan-950/90 border-cyan-300/80 text-cyan-100',
  Eliksyras: 'bg-emerald-950/90 border-emerald-400/70 text-emerald-200',
  Komponentas: 'bg-violet-950/90 border-violet-400/70 text-violet-200',
  Ritinys: 'bg-sky-950/90 border-sky-400/70 text-sky-200',
  Nuodai: 'bg-lime-950/90 border-lime-400/70 text-lime-200',
  Alchemija: 'bg-orange-950/90 border-orange-400/70 text-orange-200',
  Žirgas: 'bg-emerald-950/90 border-emerald-400/70 text-emerald-200',
  Balnas: 'bg-amber-950/90 border-amber-400/70 text-amber-200',
  'Žirgo šarvai': 'bg-cyan-950/90 border-cyan-400/70 text-cyan-200',
  Nakvynė: 'bg-sky-950/90 border-sky-400/70 text-sky-200',
  Maistas: 'bg-amber-950/90 border-amber-400/70 text-amber-200',
  Gėrimas: 'bg-violet-950/90 border-violet-400/70 text-violet-200',
  Atsargos: 'bg-emerald-950/90 border-emerald-400/70 text-emerald-200',
  Paslauga: 'bg-sky-950/90 border-sky-400/70 text-sky-200',
  Apranga: 'bg-violet-950/90 border-violet-400/70 text-violet-200',
  Įrankiai: 'bg-stone-800/90 border-stone-400/70 text-stone-200',
  Taktika: 'bg-orange-950/90 border-orange-400/70 text-orange-200',
  Alternatyva: 'bg-sky-950/90 border-sky-400/70 text-sky-200',
  Šaudmenys: 'bg-amber-950/90 border-amber-400/70 text-amber-200',
  Įranga: 'bg-stone-800/90 border-stone-400/70 text-stone-200',
  Atsarginis: 'bg-violet-950/90 border-violet-400/70 text-violet-200',
};

function getClassContextLine(
  cls: AdvisorClassOption,
  mode: NonNullable<NpcAdvisorPanelProps['classContextMode']>
): { label: string; value: string } {
  switch (mode) {
    case 'armor_weapon':
      return {
        label: 'Šarvai ir ginklai',
        value: `${cls.armorProficiency} · ${cls.weaponProficiency}`,
      };
    case 'magic':
      return {
        label: 'Magija ir stilius',
        value: cls.magicStyle,
      };
    case 'ranged':
      return {
        label: 'Įgūdžiai (Proficiency)',
        value: cls.proficiencyLabel,
      };
    default:
      return {
        label: 'Klasės profilis',
        value: `${cls.armorProficiency} · ${cls.magicStyle}`,
      };
  }
}

export const NpcAdvisorPanel: React.FC<NpcAdvisorPanelProps> = ({
  headerTitle,
  onBack,
  backLabel = '‹ Atgal į pagrindinį meniu',
  classContextMode = 'general',
  getAdvice,
  resolveItem,
  itemsHeading = 'Rekomenduojamos prekės (paspausk norėdamas peržiūrėti):',
  tipsHeading = 'Konkretūs patarimai tavo klasei ir lygiui:',
  idPrefix,
  theme = 'dark',
}) => {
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

  const selectedClassInfo = useMemo(
    () => ADVISOR_CLASSES.find((c) => c.id === selectedClassId) ?? ADVISOR_CLASSES[0],
    [selectedClassId]
  );

  const advice = useMemo(
    () => getAdvice(selectedClassId, characterLevel),
    [getAdvice, selectedClassId, characterLevel]
  );

  const resolvedItems = useMemo(() => {
    if (!resolveItem || !advice.recommendedItems) return [];
    const list: ResolvedRecommendedItem[] = [];
    for (const entry of advice.recommendedItems) {
      const resolved = resolveItem(entry);
      if (resolved) list.push(resolved);
    }
    return list;
  }, [advice.recommendedItems, resolveItem]);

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

  const contextInfo = getClassContextLine(selectedClassInfo, classContextMode);
  const isParchment = theme === 'parchment';

  return (
    <div className="space-y-4">
      {/* Optional Header Bar with Back Link */}
      {(headerTitle || onBack) && (
        <div
          className={`flex flex-wrap items-center justify-between gap-2 pb-2 border-b ${
            isParchment ? 'border-[#dfd0b1]' : 'border-stone-700/80'
          }`}
        >
          {headerTitle && (
            <div className="inline-flex items-center gap-2">
              <Sparkles
                className={`w-4 h-4 shrink-0 ${
                  isParchment ? 'text-[#9c5a14]' : 'text-sky-300'
                }`}
              />
              <span
                className={`font-display text-xs sm:text-sm uppercase tracking-widest font-bold ${
                  isParchment ? 'text-[#7a450e]' : 'text-sky-300'
                }`}
              >
                {headerTitle}
              </span>
            </div>
          )}
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className={`text-sm hover:underline font-serif italic cursor-pointer ${
                isParchment ? 'text-[#7a450e]' : 'text-[#fef08a]'
              }`}
            >
              {backLabel}
            </button>
          )}
        </div>
      )}

      {/* Inputs Row: Level (1-20) + Class Selector */}
      <div
        className={`grid grid-cols-1 md:grid-cols-12 gap-3 p-3.5 rounded-lg border ${
          isParchment
            ? 'bg-[#f4ebd7] border-[#d6c29a]'
            : 'bg-black/45 border-amber-700/45'
        }`}
      >
        <div className="md:col-span-4 space-y-1.5">
          <label
            htmlFor={`${idPrefix}-level`}
            className={`block text-xs font-display uppercase tracking-wider font-bold ${
              isParchment ? 'text-[#7a450e]' : 'text-amber-400'
            }`}
          >
            Tavo veikėjo lygis (1–20)
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => applyLevel(characterLevel - 1)}
              disabled={characterLevel <= 1}
              aria-label="Sumažinti lygį"
              className={`w-9 h-9 rounded disabled:opacity-40 border flex items-center justify-center transition-colors cursor-pointer ${
                isParchment
                  ? 'bg-[#faf6ec] hover:bg-[#ebe0c5] border-[#cbb48a] text-[#4d3213]'
                  : 'bg-stone-900 hover:bg-stone-800 border-stone-600 text-amber-200'
              }`}
            >
              <Minus className="w-4 h-4" />
            </button>
            <input
              id={`${idPrefix}-level`}
              type="number"
              min={1}
              max={20}
              value={levelInputText}
              onChange={(e) => handleLevelInputChange(e.target.value)}
              onBlur={handleLevelInputBlur}
              className={`w-20 h-9 px-2 text-center rounded border font-display text-lg font-bold focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                isParchment
                  ? 'bg-white border-[#b48a4c] text-[#2b1a0c]'
                  : 'bg-stone-950 border-amber-500/70 text-[#fef08a]'
              }`}
            />
            <button
              type="button"
              onClick={() => applyLevel(characterLevel + 1)}
              disabled={characterLevel >= 20}
              aria-label="Padidinti lygį"
              className={`w-9 h-9 rounded disabled:opacity-40 border flex items-center justify-center transition-colors cursor-pointer ${
                isParchment
                  ? 'bg-[#faf6ec] hover:bg-[#ebe0c5] border-[#cbb48a] text-[#4d3213]'
                  : 'bg-stone-900 hover:bg-stone-800 border-stone-600 text-amber-200'
              }`}
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="md:col-span-8 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor={`${idPrefix}-class`}
              className={`block text-xs font-display uppercase tracking-wider font-bold ${
                isParchment ? 'text-[#7a450e]' : 'text-amber-400'
              }`}
            >
              Pasirink klasę (D&amp;D 5e · Žemaitija 1398)
            </label>
            {isPersistedInStorage && (
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-display font-bold uppercase tracking-wider border ${
                  isParchment
                    ? 'bg-[#e7f0e2] border-[#9ec18f] text-[#285420]'
                    : 'bg-emerald-950/70 border-emerald-500/45 text-emerald-300'
                }`}
                title="Tavo pasirinktas lygis ir klasė išsaugoti naršyklėje (localStorage) ir galioja pas visus miestelio NPC"
              >
                <Check className="w-3 h-3" />
                Įsiminta naršyklėje
              </span>
            )}
          </div>
          <select
            id={`${idPrefix}-class`}
            value={selectedClassId}
            onChange={(e) => setSelectedClassId(e.target.value as AdvisorClassId)}
            className={`w-full h-9 px-3 rounded border font-serif text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer ${
              isParchment
                ? 'bg-white border-[#b48a4c] text-[#2b1a0c]'
                : 'bg-stone-950 border-amber-500/70 text-amber-100'
            }`}
          >
            {ADVISOR_CLASSES.map((cls) => (
              <option
                key={cls.id}
                value={cls.id}
                className={
                  isParchment
                    ? 'bg-white text-[#2b1a0c]'
                    : 'bg-stone-950 text-amber-100'
                }
              >
                {cls.ltLabel} — {cls.balticRole}
              </option>
            ))}
          </select>
          <div
            className={`text-[11px] sm:text-xs leading-snug ${
              isParchment ? 'text-[#5b4630]' : 'text-stone-300'
            }`}
          >
            <span
              className={`font-semibold ${
                isParchment ? 'text-[#8a5114]' : 'text-amber-400/90'
              }`}
            >
              {contextInfo.label}:
            </span>{' '}
            {contextInfo.value}
          </div>
        </div>
      </div>

      {/* NPC Advice Summary */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className={`inline-flex items-center gap-2 text-xs sm:text-sm font-display uppercase tracking-wider font-bold ${
              isParchment ? 'text-[#7a450e]' : 'text-sky-300'
            }`}
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span>{advice.tierTitle}</span>
          </div>
          {advice.budgetBadge && (
            <span
              className={`px-3 py-0.5 rounded border font-display text-xs font-bold ${
                isParchment
                  ? 'bg-[#efe4cc] border-[#cbb48a] text-[#4d3213]'
                  : 'bg-amber-950/80 border-amber-500/60 text-[#fef08a]'
              }`}
            >
              {advice.budgetBadge}
            </span>
          )}
        </div>

        <p
          className={`italic text-sm sm:text-base leading-relaxed ${
            isParchment ? 'text-[#5a3b18]' : 'text-amber-200'
          }`}
        >
          {advice.npcQuote}
        </p>

        <p
          className={`text-sm leading-relaxed ${
            isParchment ? 'text-[#2e2319]' : 'text-stone-200'
          }`}
        >
          {advice.strategySummary}
        </p>

        {/* Optional Bullet Tips */}
        {advice.tips && advice.tips.length > 0 && (
          <div
            className={`p-3 rounded-lg border space-y-1.5 ${
              isParchment
                ? 'bg-[#f8f1e1] border-[#dfd0b1]'
                : 'bg-black/35 border-stone-700/80'
            }`}
          >
            <div
              className={`text-xs font-display uppercase tracking-wider font-bold ${
                isParchment ? 'text-[#7a450e]' : 'text-amber-400'
              }`}
            >
              {tipsHeading}
            </div>
            <ul
              className={`space-y-1.5 text-xs sm:text-sm leading-relaxed ${
                isParchment ? 'text-[#2e2319]' : 'text-stone-100'
              }`}
            >
              {advice.tips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span
                    className={`font-bold shrink-0 ${
                      isParchment ? 'text-[#9c5a14]' : 'text-[#fef08a]'
                    }`}
                  >
                    •
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Watch Out Note */}
        <div
          className={`flex items-start gap-2.5 p-2.5 sm:p-3 rounded border text-xs sm:text-sm ${
            isParchment
              ? 'bg-[#f4e6c8] border-[#c89a4e] text-[#493012]'
              : 'bg-amber-950/35 border-amber-600/50 text-amber-100/90'
          }`}
        >
          <AlertTriangle
            className={`w-4 h-4 shrink-0 mt-0.5 ${
              isParchment ? 'text-[#9c5a14]' : 'text-amber-400'
            }`}
          />
          <div>
            <span
              className={`font-display font-bold uppercase mr-1.5 ${
                isParchment ? 'text-[#7a450e]' : 'text-amber-300'
              }`}
            >
              Svarbi pastaba:
            </span>
            {advice.watchOutNote}
          </div>
        </div>
      </div>

      {/* Recommended Shop Items */}
      {resolvedItems.length > 0 && (
        <div className="space-y-2">
          <div
            className={`text-xs font-display uppercase tracking-widest font-bold ${
              isParchment ? 'text-[#7a450e]' : 'text-amber-400'
            }`}
          >
            {itemsHeading}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {resolvedItems.map((rec) => (
              <button
                key={`${rec.entry.kind ?? 'item'}-${rec.entry.itemId}-${rec.entry.roleTag}`}
                type="button"
                onClick={rec.onSelect}
                className="text-left p-3 rounded bg-black/45 hover:bg-amber-950/45 border border-stone-700/80 hover:border-amber-400/80 transition-all group cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-display font-bold uppercase border ${
                        ROLE_TAG_STYLES_DARK[rec.entry.roleTag] ??
                        ROLE_TAG_STYLES_DARK['Įranga']
                      }`}
                    >
                      {rec.entry.roleTag}
                    </span>
                    <span className="font-display text-sm font-bold text-[#fef08a] group-hover:underline">
                      {rec.name}
                    </span>
                  </div>
                  <span className="text-xs font-display font-bold text-amber-300 shrink-0">
                    {rec.price}
                  </span>
                </div>
                <p className="text-xs text-stone-300 leading-snug">{rec.entry.reason}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
