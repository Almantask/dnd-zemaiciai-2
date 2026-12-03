export type PlaceId =
  | 'town'
  | 'tavern'
  | 'archive'
  | 'character_creation'
  | 'smithy'
  | 'magic_shop'
  | 'tailor'
  | 'archery'
  | 'stable'
  | 'general_shop'
  | 'alka';

export interface FootstepPoint {
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  angle: number; // degrees rotation
  isLeft?: boolean;
}

export interface TownBuilding {
  id: PlaceId;
  name: string;
  subtitle: string;
  description: string;
  locationNote: string;
  iteration: 1 | 2 | 3;
  isOpen: boolean;
  // Hotspot position & size on the town image (in percentages)
  hotspot: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  // Label badge anchor in percentage
  labelPos: {
    x: number;
    y: number;
  };
  // Footstep path from town center crossroads to building entrance
  footsteps: FootstepPoint[];
  preloadImage?: string;
}

export interface CurrencyEntry {
  id: string;
  ltName: string;
  altName: string;
  dndCode: string;
  dndFull: string;
  conversion: string;
  description: string;
  badgeColor: string;
}

export interface ShopItem {
  id: string;
  category: 'food' | 'drink' | 'travel' | 'lodging';
  name: string;
  dndTerm: string;
  price: string;
  description: string;
  statsAndEffects: string;
  visualDescription: string;
  shopkeeperComment: string;
  whenToUse: string;
  // Optional direct hotspot on the tavern interior illustration
  counterHotspot?: {
    x: number;
    y: number;
    width: number;
    height: number;
    label: string;
    labelAlign?: 'top' | 'center' | 'bottom';
    labelHAlign?: 'left' | 'center' | 'right';
    labelAbove?: boolean;
  };
}

export interface HeroTopic {
  id: string;
  title: string;
  category: string;
  summary: string;
  placeholderNote: string;
  tips: string[];
}

export interface TavernHero {
  id: string;
  name: string;
  classTitle: string;
  dndClass: string;
  specialty: string;
  greeting: string;
  hotspot: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  topics: HeroTopic[];
}

export interface BookSpreadChoice {
  id: string;
  text: string;
  detailNote?: string;
  action?: 'next' | 'prev' | 'close';
}

export interface BookSpread {
  id: string;
  sessionNumber: number; // 0 for prologue
  tabLabel: string;
  romanPlate?: string;
  title: string;
  dateLabel: string;
  isBookmarked?: boolean;
  storyParagraphs: string[];
  promptQuestion?: string;
  choices?: BookSpreadChoice[];
  illustrationTitle: string;
  illustrationCaption: string;
  illustrationPlaceholderNote: string;
  illustrationUrl?: string;
  illustrationScene?:
    | 'tavern'
    | 'forest'
    | 'cavern'
    | 'hillfort'
    | 'innkeeper'
    | 'scouts'
    | 'horn'
    | 'shield'
    | 'moss'
    | 'runes'
    | 'lake'
    | 'archive';
}

export type ArchiveEntityCategory =
  | 'vieta'
  | 'daiktas'
  | 'asmuo'
  | 'zmones'
  | 'zenklai';

export interface ArchiveEntityFact {
  label: string;
  value: string;
}

export interface ArchiveEntity {
  id: string;
  category: ArchiveEntityCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  romanPlate?: string;
  paragraphs: string[];
  keyFacts?: ArchiveEntityFact[];
  relatedIds?: string[];
  illustrationTitle: string;
  illustrationCaption: string;
  illustrationScene:
    | 'tavern'
    | 'forest'
    | 'cavern'
    | 'hillfort'
    | 'innkeeper'
    | 'scouts'
    | 'horn'
    | 'shield'
    | 'moss'
    | 'runes'
    | 'lake'
    | 'archive';
  illustrationUrl?: string;
}

export interface MapMarker {
  id: string;
  name: string;
  type: string;
  x: number; // percentage
  y: number; // percentage
  status: string;
  description: string;
}

export interface ArchiveMap {
  id: string;
  mapNumber: number;
  title: string;
  regionSubtitle: string;
  acquiredNote: string;
  imageUrl: string;
  markers: MapMarker[];
}

export interface TrophyItem {
  id: string;
  name: string;
  sessionLabel: string;
  category: string;
  shortNote: string;
  fullStoryPlaceholder: string;
  quirkNote: string;
  shelfSlot: string;
}

export type TimelineEraId = 'seniai' | 'tevu-laikais' | 'pastaraisiais-metais';

export interface TimelineEntry {
  id: string;
  date: string;
  /** True when the date leads directly into the sentence without an em-dash separator. */
  omitDash?: boolean;
  /** Supports `**bold**` spans for historical emphasis. */
  text: string;
  /** Highlights major turning points visually on the parchment timeline rail. */
  isKeyEvent?: boolean;
}

export interface TimelineEra {
  id: TimelineEraId;
  title: string;
  periodRange: string;
  romanPlate: string;
  subtitle: string;
  illustrationTitle: string;
  illustrationCaption: string;
  illustrationScene: 'battles' | 'dynasty' | 'salynas';
  entries: TimelineEntry[];
}

export type ArcheryItemCategory = 'weapon' | 'ammo';

export interface ArcheryItem {
  id: string;
  category: ArcheryItemCategory;
  name: string;
  dndTerm: string;
  price: string;
  priceCp: number; // Price in copper (denarai) for exact kit total formatting
  damageAndProperties: string;
  description: string;
  visualDescription: string;
  shopkeeperComment: string;
  whenToUse: string;
  counterHotspot?: {
    x: number;
    y: number;
    width: number;
    height: number;
    label: string;
    labelAlign?: 'top' | 'center' | 'bottom';
    labelHAlign?: 'left' | 'center' | 'right';
    labelAbove?: boolean;
  };
}

export interface ArcheryTopic {
  id: string;
  title: string;
  category: string;
  summary: string;
  points: string[];
}


export interface StableHorse {
  id: string;
  name: string;
  subtitle: string;
  dndTerm: string;
  buyPrice: string;
  rentPricePerDay: string;
  rentDeposit: string;
  size: string;
  ac: number;
  hp: string;
  speed: string;
  carryingCapacity: string;
  abilities: {
    str: string;
    dex: string;
    con: string;
    int: string;
    wis: string;
    cha: string;
  };
  attack: string;
  specialTrait?: string;
  description: string;
  visualDescription: string;
  saddlerComment: string;
  bestFor: string;
  hotspot: {
    x: number;
    y: number;
    width: number;
    height: number;
    label: string;
  };
}

export interface SaddlerItem {
  id: string;
  category: 'tack' | 'barding';
  name: string;
  dndTerm: string;
  price: string;
  weightOrProps: string;
  description: string;
  mechanicalRule: string;
  saddlerComment: string;
  whenToUse: string;
  sceneHotspot?: {
    x: number;
    y: number;
    width: number;
    height: number;
    label: string;
    labelAlign?: 'top' | 'center' | 'bottom';
    labelHAlign?: 'left' | 'center' | 'right';
    labelAbove?: boolean;
  };
}

export interface RidingRuleTopic {
  id: string;
  title: string;
  dndReference: string;
  summary: string;
  saddlerIntro: string;
  rules: {
    heading: string;
    detail: string;
  }[];
  proTip: string;
}

export type GeneralShopCategoryId =
  | 'containers'
  | 'lighting'
  | 'camping'
  | 'tools'
  | 'hanseatic';

export interface GeneralShopCategory {
  id: GeneralShopCategoryId;
  numberLabel: string;
  title: string;
  shortTitle: string;
  intro: string;
}

export interface GeneralShopItem {
  id: string;
  category: GeneralShopCategoryId;
  name: string;
  dndTerm: string;
  price: string;
  weight: string;
  description: string;
  mechanicalRule: string;
  visualDescription: string;
  shopkeeperComment: string;
  whenToUse: string;
  sceneHotspot?: {
    x: number;
    y: number;
    width: number;
    height: number;
    label: string;
    labelAlign?: 'top' | 'center' | 'bottom';
    labelHAlign?: 'left' | 'center' | 'right';
    labelAbove?: boolean;
  };
}

export type TailorCategoryId =
  | 'armor'
  | 'weapons'
  | 'gear'
  | 'clothing'
  | 'tools';

export interface TailorCategory {
  id: TailorCategoryId;
  numberLabel: string;
  title: string;
  shortTitle: string;
  intro: string;
}

export interface TailorItem {
  id: string;
  category: TailorCategoryId;
  name: string;
  dndTerm: string;
  price: string;
  statsSummary: string;
  weight: string;
  description: string;
  mechanicalRule: string;
  visualDescription: string;
  shopkeeperComment: string;
  whenToUse: string;
  sceneHotspot?: {
    x: number;
    y: number;
    width: number;
    height: number;
    label: string;
    labelAlign?: 'top' | 'center' | 'bottom';
    labelAbove?: boolean;
  };
}

export type MagicShopCategoryId =
  | 'healing'
  | 'alchemy'
  | 'poisons'
  | 'tools'
  | 'focuses'
  | 'books'
  | 'components'
  | 'scrolls'
  | 'common_magic'
  | 'jewelry'
  | 'magic_jewelry';

export interface MagicShopCategory {
  id: MagicShopCategoryId;
  numberLabel: string;
  title: string;
  shortTitle: string;
  intro: string;
  dmNote?: string;
}

export interface MagicShopItem {
  id: string;
  category: MagicShopCategoryId;
  subGroup?: string;
  name: string;
  dndTerm: string;
  price: string;
  metaBadge?: string;
  description: string;
  mechanicalRule: string;
  visualDescription: string;
  shopkeeperComment: string;
  whenToUse: string;
  sceneHotspot?: {
    x: number;
    y: number;
    width: number;
    height: number;
    label: string;
    labelAlign?: 'top' | 'center' | 'bottom';
    labelHAlign?: 'left' | 'center' | 'right';
    labelAbove?: boolean;
  };
}

export interface MagicShopService {
  id: string;
  title: string;
  dndTerm: string;
  price: string;
  description: string;
}

export interface MagicShopCraftingRule {
  id: string;
  title: string;
  dndReference: string;
  summary: string;
  details: string;
}

export type SmithyCategoryId =
  | 'armor'
  | 'armor_parts'
  | 'simple_melee'
  | 'martial_melee'
  | 'ranged'
  | 'magic_weapons';

export type ArmorPartSlot = 'helmet' | 'chest' | 'gloves' | 'pants';

export interface SmithyCategory {
  id: SmithyCategoryId;
  numberLabel: string;
  title: string;
  shortTitle: string;
  intro: string;
  dmNote?: string;
}

export interface SmithyItem {
  id: string;
  category: SmithyCategoryId;
  subGroup?: string;
  armorSlot?: ArmorPartSlot;
  priceCp?: number;
  weightLb?: number;
  name: string;
  dndTerm: string;
  price: string;
  statsSummary: string;
  rarity?: string;
  attunement?: boolean;
  isMagic?: boolean;
  description: string;
  mechanicalRule: string;
  visualDescription: string;
  shopkeeperComment: string;
  whenToUse: string;
  sceneHotspot?: {
    x: number;
    y: number;
    width: number;
    height: number;
    label: string;
    labelAlign?: 'top' | 'center' | 'bottom';
    labelHAlign?: 'left' | 'center' | 'right';
    labelAbove?: boolean;
    glowColor?: 'amber' | 'cyan' | 'orange' | 'emerald';
  };
}

export interface SmithyService {
  id: string;
  title: string;
  dndTerm: string;
  price: string;
  description: string;
}

export interface SmithyRule {
  id: string;
  title: string;
  dndReference: string;
  summary: string;
  details: string;
}





