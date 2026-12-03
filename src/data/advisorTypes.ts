export type AdvisorClassId =
  | 'Fighter'
  | 'Ranger'
  | 'Rogue'
  | 'Barbarian'
  | 'Paladin'
  | 'Monk'
  | 'Bard'
  | 'Cleric'
  | 'Druid'
  | 'Wizard'
  | 'Sorcerer'
  | 'Warlock'
  | 'Artificer';

export type LevelTier = 'early' | 'midLow' | 'midHigh' | 'high';

export interface AdvisorClassOption {
  id: AdvisorClassId;
  ltLabel: string;
  ltName: string;
  balticRole: string;
  proficiencyLabel: string;
  armorProficiency: string;
  weaponProficiency: string;
  magicStyle: string;
  hasExtraAttackAt5: boolean;
}

export const ADVISOR_CLASSES: AdvisorClassOption[] = [
  {
    id: 'Ranger',
    ltLabel: 'Ranger',
    ltName: 'Šaulys (Ranger)',
    balticRole: 'Medžiotojas, pėdsekys, kūlgrindų vedlys',
    proficiencyLabel: 'Visi paprastieji ir kariniai ginklai (Simple & Martial)',
    armorProficiency: 'Lengvieji ir vidutiniai šarvai, skydai',
    weaponProficiency: 'Paprastieji ir kariškieji ginklai (Simple & Martial)',
    magicStyle: 'Pusinis gamtos burtininkas (WIS, nuo 2 l.) — žvalgyba, pėdsakai, gydymas',
    hasExtraAttackAt5: true,
  },
  {
    id: 'Fighter',
    ltLabel: 'Fighter',
    ltName: 'Karys (Fighter)',
    balticRole: 'Bajoras raitelis, samdinys, šaulys',
    proficiencyLabel: 'Visi paprastieji ir kariniai ginklai (Simple & Martial)',
    armorProficiency: 'Visi šarvai (Light, Medium, Heavy) ir skydai',
    weaponProficiency: 'Visi paprastieji ir kariškieji ginklai (Simple & Martial)',
    magicStyle: 'Kovos meistras (Eldritch Knight — INT burtai nuo 3 l.)',
    hasExtraAttackAt5: true,
  },
  {
    id: 'Rogue',
    ltLabel: 'Rogue',
    ltName: 'Vagis / Žvalgas (Rogue)',
    balticRole: 'Šnipas, kontrabandininkas, pervedėjas',
    proficiencyLabel: 'Paprastieji ginklai + Vienarankis arbaletas',
    armorProficiency: 'Tik lengvieji šarvai (Light Armor)',
    weaponProficiency: 'Paprastieji ginklai, končiaras, trumpasis kalavijas, vienarankis arbaletas',
    magicStyle: 'Tylos ir gudrybių meistras (Arcane Trickster — INT burtai nuo 3 l.)',
    hasExtraAttackAt5: false,
  },
  {
    id: 'Bard',
    ltLabel: 'Bard',
    ltName: 'Dainius (Bard)',
    balticRole: 'Dainius, kanklininkas, vaidila',
    proficiencyLabel: 'Paprastieji ginklai + Vienarankis arbaletas (Valor — visi Martial)',
    armorProficiency: 'Lengvieji šarvai (Valor/Swords — vidutiniai šarvai ir skydas)',
    weaponProficiency: 'Paprastieji ginklai, končiaras, trumpasis/pusantrinis kalavijas, vienarankis arbaletas',
    magicStyle: 'Pilnas dainų ir kerų burtininkas (CHA) — kontrolė, gydymas, įkvėpimas',
    hasExtraAttackAt5: false,
  },
  {
    id: 'Barbarian',
    ltLabel: 'Barbarian',
    ltName: 'Barbaras (Barbarian)',
    balticRole: 'Girių karys, žvėries dvasios vedamas',
    proficiencyLabel: 'Visi paprastieji ir kariniai ginklai (Simple & Martial)',
    armorProficiency: 'Lengvieji, vidutiniai šarvai, skydai (arba Unarmored Defense: 10 + DEX + CON)',
    weaponProficiency: 'Visi paprastieji ir kariškieji ginklai (Simple & Martial)',
    magicStyle: 'Įniršio (Rage) karys — jokių burtų įniršio metu, bet atsparumas fizinei žalai',
    hasExtraAttackAt5: true,
  },
  {
    id: 'Paladin',
    ltLabel: 'Paladin',
    ltName: 'Paladinas (Paladin)',
    balticRole: 'Priesaikos karys, riteris',
    proficiencyLabel: 'Visi paprastieji ir kariniai ginklai (Simple & Martial)',
    armorProficiency: 'Visi šarvai (Light, Medium, Heavy) ir skydai',
    weaponProficiency: 'Visi paprastieji ir kariškieji ginklai (Simple & Martial)',
    magicStyle: 'Šventosios priesaikos karys (CHA, nuo 2 l.) — Divine Smite, auros, Find Steed',
    hasExtraAttackAt5: true,
  },
  {
    id: 'Monk',
    ltLabel: 'Monk',
    ltName: 'Vienuolis (Monk)',
    balticRole: 'Kūlgrindų bėgikas, rytų kovotojas',
    proficiencyLabel: 'Paprastieji ginklai (Kensei — gali pasirinkti Kukmedžio lanką)',
    armorProficiency: 'Be šarvų ir be skydo (Unarmored Defense: 10 + DEX + WIS)',
    weaponProficiency: 'Paprastieji ginklai ir trumpasis kalavijas (Shortsword)',
    magicStyle: 'Ki energijos meistras (WIS) — greitis, apsvaiginimas, neginkluota kova',
    hasExtraAttackAt5: true,
  },
  {
    id: 'Cleric',
    ltLabel: 'Cleric',
    ltName: 'Dvasininkas / Vaidila (Cleric)',
    balticRole: 'Vaidila, žynys, dvasininkas',
    proficiencyLabel: 'Paprastieji ginklai (Tempest / War — visi Martial)',
    armorProficiency: 'Lengvieji, vidutiniai šarvai ir skydai (Life/Tempest/War/Forge — Heavy)',
    weaponProficiency: 'Paprastieji ginklai (Tempest / War — visi Martial)',
    magicStyle: 'Pilnas tikėjimo burtininkas (WIS) — gydymas, palaiminimai, šventoji ugnis',
    hasExtraAttackAt5: false,
  },
  {
    id: 'Druid',
    ltLabel: 'Druid',
    ltName: 'Žynys / Druidas (Druid)',
    balticRole: 'Žynys, žolininkė, girių sargas',
    proficiencyLabel: 'Svaidomieji smiginiai (Dart), Odinė svaidyklė (Sling)',
    armorProficiency: 'Lengvieji, vidutiniai šarvai ir skydai (tik NE metaliniai!)',
    weaponProficiency: 'Buožė, durklas, smiginys, akstis, lazda, pjautuvas, ietis, totoriškas kardas, svaidyklė',
    magicStyle: 'Pilnas gamtos burtininkas (WIS) — Wild Shape, lauko kontrolė, gydymas',
    hasExtraAttackAt5: false,
  },
  {
    id: 'Artificer',
    ltLabel: 'Artificer',
    ltName: 'Išradėjas (Artificer)',
    balticRole: 'Meistras išradėjas, parako ir runų žinovas',
    proficiencyLabel: 'Paprastieji ginklai (Battle Smith — visi Martial; Repeating Shot!)',
    armorProficiency: 'Lengvieji, vidutiniai šarvai, skydai (Armorer — Heavy)',
    weaponProficiency: 'Paprastieji ginklai (Battle Smith — Martial)',
    magicStyle: 'Infuzijų ir įrankių burtininkas (INT) — magiški daiktai, alchemija, patrankos',
    hasExtraAttackAt5: false,
  },
  {
    id: 'Warlock',
    ltLabel: 'Warlock',
    ltName: 'Sandėrio žynys (Warlock)',
    balticRole: 'Sandėrio burtininkas (su Velniu, Giltine ar laume)',
    proficiencyLabel: 'Paprastieji ginklai (Hexblade / Pact of the Blade — Martial)',
    armorProficiency: 'Lengvieji šarvai (Hexblade — vidutiniai šarvai ir skydas)',
    weaponProficiency: 'Paprastieji ginklai (Hexblade — kariškieji ginklai)',
    magicStyle: 'Trumpojo poilsio burtininkas (CHA) — Eldritch Blast, invokacijos, pakto lizdai',
    hasExtraAttackAt5: false,
  },
  {
    id: 'Wizard',
    ltLabel: 'Wizard',
    ltName: 'Burtininkas (Wizard)',
    balticRole: 'Raštingas mokslinčius, burtų knygų žinovas',
    proficiencyLabel: 'Tik Smiginiai (Dart), Svaidyklė (Sling), Lengvasis arbaletas',
    armorProficiency: 'Be šarvų (naudoja Mage Armor + Shield; Bladesinger — Light)',
    weaponProficiency: 'Durklas, smiginys, svaidyklė, lazda, lengvasis arbaletas',
    magicStyle: 'Pilnas akademinis burtininkas (INT) — burtų knyga, ritualai, lauko kontrolė',
    hasExtraAttackAt5: false,
  },
  {
    id: 'Sorcerer',
    ltLabel: 'Sorcerer',
    ltName: 'Kerėtojas (Sorcerer)',
    balticRole: 'Žaibo trenktas, laumės palikuonis',
    proficiencyLabel: 'Tik Smiginiai (Dart), Svaidyklė (Sling), Lengvasis arbaletas',
    armorProficiency: 'Be šarvų (Draconic Bloodline — 13 + DEX; kiti — Mage Armor)',
    weaponProficiency: 'Durklas, smiginys, svaidyklė, lazda, lengvasis arbaletas',
    magicStyle: 'Įgimtos magijos burtininkas (CHA) — Metamagic (Twinned, Quickened, Subtle)',
    hasExtraAttackAt5: false,
  },
];

export function clampCharacterLevel(rawLevel: number): number {
  return Math.max(1, Math.min(20, Math.floor(rawLevel) || 1));
}

export function getLevelTier(level: number): LevelTier {
  const lv = clampCharacterLevel(level);
  if (lv <= 2) return 'early';
  if (lv <= 4) return 'midLow';
  if (lv <= 10) return 'midHigh';
  return 'high';
}

export function getDefaultTierTitle(level: number): string {
  const lv = clampCharacterLevel(level);
  const tier = getLevelTier(lv);
  switch (tier) {
    case 'early':
      return `${lv} lygis · Pradžios etapas (taupus ir patikimas pasiruošimas)`;
    case 'midLow':
      return `${lv} lygis · Subklasės ir pirmojo talento (4 l.) etapas`;
    case 'midHigh':
      return `${lv} lygis · Patyrusio žygio dalyvio etapas (5–10 l.)`;
    case 'high':
      return `${lv} lygis · Veterano ir didvyrio etapas (11–20 l.)`;
  }
}

export interface RecommendedShopEntry {
  itemId: string;
  roleTag: string;
  reason: string;
  /** Optional kind for shops that mix distinct entity types (e.g. Stable horses vs tack). */
  kind?: 'item' | 'horse';
}

export interface NpcAdviceResult {
  tierTitle: string;
  budgetBadge?: string;
  npcQuote: string;
  strategySummary: string;
  watchOutNote: string;
  tips?: string[];
  recommendedItems?: RecommendedShopEntry[];
}
