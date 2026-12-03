import React, { useEffect, useMemo, useState } from 'react';
import { Check, Minus, Plus, Shield, Swords, User } from 'lucide-react';
import { ADVISOR_CLASSES, AdvisorClassId } from '../data/advisorTypes';
import { useCharacterProfile } from '../context/CharacterProfileContext';
import { ShieldDialogFrame } from './DialoguePrototypes';

interface CharacterProfileModalProps {
  onOpenChange?: (isOpen: boolean) => void;
  /** Hide the floating corner button while a full-screen reader or external view is open. */
  hidden?: boolean;
  /** Current scene key; changing routes automatically closes the modal. */
  routeKey?: string;
}

const QUICK_LEVELS = [1, 2, 3, 4, 5, 8, 10, 15, 20];

export const CharacterProfileModal: React.FC<CharacterProfileModalProps> = ({
  onOpenChange,
  hidden = false,
  routeKey,
}) => {
  const {
    characterLevel,
    selectedClassId,
    isPersistedInStorage,
    setCharacterLevel,
    setSelectedClassId,
  } = useCharacterProfile();

  const [isOpen, setIsOpen] = useState(false);
  const [levelInputText, setLevelInputText] = useState<string>(String(characterLevel));

  useEffect(() => {
    setLevelInputText(String(characterLevel));
  }, [characterLevel]);

  const updateOpen = (next: boolean) => {
    setIsOpen(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (hidden && isOpen) updateOpen(false);
  }, [hidden, isOpen]);

  useEffect(() => {
    if (isOpen) updateOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey]);

  const selectedClass = useMemo(
    () => ADVISOR_CLASSES.find((c) => c.id === selectedClassId) ?? ADVISOR_CLASSES[0],
    [selectedClassId]
  );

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

  return (
    <>
      {/* Global Character Level & Class Trigger Button */}
      {!hidden && (
        <button
          type="button"
          onClick={() => updateOpen(!isOpen)}
          title={`Mano veikėjas: ${characterLevel} l. ${selectedClass.ltLabel} — paspausk, kad pakeistum lygį ir klasę`}
          aria-label={`Pakeisti veikėjo lygį ir klasę (dabar: ${characterLevel} lygis, ${selectedClass.ltLabel})`}
          className="fixed top-[60px] right-3 sm:top-4 sm:right-16 z-[60] flex items-center justify-center gap-1.5 h-10 min-w-10 px-2 sm:px-3.5 rounded-lg bg-stone-900/88 hover:bg-stone-800 border border-amber-600/60 hover:border-amber-400/85 text-amber-100 backdrop-blur-md shadow-md transition-all cursor-pointer group"
        >
          <User className="w-4 h-4 text-amber-400 group-hover:text-[#fef08a] shrink-0" />
          <span className="font-display text-[11px] sm:text-xs font-bold tracking-wide whitespace-nowrap">
            <span className="sm:hidden">{characterLevel} l.</span>
            <span className="hidden sm:inline">
              {characterLevel} l. · {selectedClass.ltLabel}
            </span>
          </span>
        </button>
      )}

      {/* Character Profile Switcher Modal */}
      {isOpen && (
        <ShieldDialogFrame
          titlePlaque="Mano veikėjas"
          subtitlePlaque="Lygis ir klasė visiems miestelio NPC"
          onClose={() => updateOpen(false)}
          position="center"
          maxWidthClass="max-w-4xl"
          zIndexClass="z-[70]"
        >
          <div className="space-y-5">
            {/* Top Info + Saved Badge */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-700/80">
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Pasirink savo veikėjo <strong className="text-amber-200">lygį (1–20)</strong> ir{' '}
                <strong className="text-amber-200">klasę</strong> — visi miestelio pirkėjai,
                meistrai ir smuklės herojai pritaikys patarimus būtent tau.
              </p>
              {isPersistedInStorage && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-display font-bold uppercase tracking-wider bg-emerald-950/75 border border-emerald-500/50 text-emerald-300 shrink-0">
                  <Check className="w-3.5 h-3.5" />
                  Įsiminta naršyklėje
                </span>
              )}
            </div>

            {/* 1. LEVEL SELECTOR */}
            <div className="p-3.5 rounded-lg bg-black/45 border border-amber-700/45 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label
                  htmlFor="global-character-level"
                  className="text-xs font-display uppercase tracking-wider text-amber-400 font-bold"
                >
                  Veikėjo lygis (1–20)
                </label>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => applyLevel(characterLevel - 1)}
                    disabled={characterLevel <= 1}
                    aria-label="Sumažinti lygį"
                    className="w-9 h-9 rounded bg-stone-900 hover:bg-stone-800 disabled:opacity-40 border border-stone-600 flex items-center justify-center text-amber-200 transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    id="global-character-level"
                    type="number"
                    min={1}
                    max={20}
                    value={levelInputText}
                    onChange={(e) => handleLevelInputChange(e.target.value)}
                    onBlur={() => applyLevel(characterLevel)}
                    className="w-20 h-9 px-2 text-center rounded bg-stone-950 border border-amber-500/70 text-[#fef08a] font-display text-lg font-bold focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  <button
                    type="button"
                    onClick={() => applyLevel(characterLevel + 1)}
                    disabled={characterLevel >= 20}
                    aria-label="Padidinti lygį"
                    className="w-9 h-9 rounded bg-stone-900 hover:bg-stone-800 disabled:opacity-40 border border-stone-600 flex items-center justify-center text-amber-200 transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Quick Level Buttons */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-display uppercase tracking-wider text-stone-400 mr-1">
                  Greitas pasirinkimas:
                </span>
                {QUICK_LEVELS.map((lv) => {
                  const active = characterLevel === lv;
                  return (
                    <button
                      key={lv}
                      type="button"
                      onClick={() => applyLevel(lv)}
                      className={`px-2.5 py-1 rounded text-xs font-display font-bold transition-all cursor-pointer ${
                        active
                          ? 'bg-amber-500/30 border border-[#fef08a] text-[#fef08a]'
                          : 'bg-stone-900/80 border border-stone-700 text-stone-300 hover:border-amber-500/60 hover:text-amber-100'
                      }`}
                    >
                      {lv} l.
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. CLASS GRID */}
            <div className="space-y-2">
              <div className="text-xs font-display uppercase tracking-wider text-amber-400 font-bold">
                Veikėjo klasė (D&amp;D 5e · Žemaitija 1398)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {ADVISOR_CLASSES.map((cls) => {
                  const isSelected = cls.id === selectedClassId;
                  return (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => setSelectedClassId(cls.id as AdvisorClassId)}
                      className={`text-left p-2.5 rounded-lg border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-amber-500/20 border-[#fef08a] shadow-[0_0_14px_rgba(254,240,138,0.2)]'
                          : 'bg-black/40 border-stone-700/80 hover:border-amber-500/60 hover:bg-stone-900/70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-display text-sm font-bold ${
                            isSelected ? 'text-[#fef08a]' : 'text-amber-100'
                          }`}
                        >
                          {cls.ltLabel}
                        </span>
                        {isSelected && (
                          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-amber-400/25 border border-[#fef08a] text-[#fef08a]">
                            <Check className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] sm:text-xs text-stone-300 leading-snug mt-0.5">
                        {cls.balticRole}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. SELECTED CLASS SUMMARY + CLOSE BUTTON */}
            <div className="p-3 rounded-lg bg-amber-950/30 border border-amber-700/45 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1 text-xs text-stone-200 min-w-0">
                <div className="flex items-center gap-1.5 font-display text-sm font-bold text-[#fef08a]">
                  <Swords className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>
                    {characterLevel} lygio {selectedClass.ltName}
                  </span>
                </div>
                <div className="flex items-start gap-1.5 text-stone-300">
                  <Shield className="w-3.5 h-3.5 text-amber-400/90 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-amber-200">Šarvai:</strong>{' '}
                    {selectedClass.armorProficiency}
                  </span>
                </div>
                <div className="text-stone-300">
                  <strong className="text-amber-200">Stilius:</strong> {selectedClass.magicStyle}
                </div>
              </div>

              <button
                type="button"
                onClick={() => updateOpen(false)}
                className="px-4 py-2 rounded-lg bg-amber-500/25 hover:bg-amber-500/35 border border-[#fef08a] text-[#fef08a] font-display text-xs sm:text-sm font-bold tracking-wide whitespace-nowrap transition-colors cursor-pointer shrink-0"
              >
                Išsaugoti ir tęsti
              </button>
            </div>
          </div>
        </ShieldDialogFrame>
      )}
    </>
  );
};
