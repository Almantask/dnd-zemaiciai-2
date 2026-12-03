import { PlaceId } from '../types';

export interface AppRoute {
  place: PlaceId;
  segments: string[];
}

/**
 * Canonical Lithuanian URL slugs for every place in the town.
 */
export const PLACE_SLUGS: Record<PlaceId, string> = {
  town: '',
  tavern: 'smukle',
  archive: 'archyvas',
  character_creation: 'veikejo-kurimas',
  smithy: 'kalve',
  magic_shop: 'magijos-parduotuve',
  tailor: 'siuvejas',
  archery: 'saudykla',
  stable: 'arklides',
  general_shop: 'svirnas',
  alka: 'alka',
};

/**
 * Lookup map accepting both canonical Lithuanian slugs and legacy English PlaceIds / aliases.
 */
const SLUG_TO_PLACE: Record<string, PlaceId> = {
  '': 'town',
  town: 'town',
  miestelis: 'town',

  smukle: 'tavern',
  tavern: 'tavern',

  archyvas: 'archive',
  archive: 'archive',

  'veikejo-kurimas': 'character_creation',
  character_creation: 'character_creation',
  'character-creation': 'character_creation',
  burtininkas: 'character_creation',

  kalve: 'smithy',
  smithy: 'smithy',

  'magijos-parduotuve': 'magic_shop',
  magic_shop: 'magic_shop',
  'magic-shop': 'magic_shop',
  magija: 'magic_shop',

  siuvejas: 'tailor',
  odadirbys: 'tailor',
  tailor: 'tailor',

  saudykla: 'archery',
  archery: 'archery',

  arklides: 'stable',
  stable: 'stable',

  svirnas: 'general_shop',
  general_shop: 'general_shop',
  'general-shop': 'general_shop',

  alka: 'alka',
};

const LT_CHAR_MAP: Record<string, string> = {
  ą: 'a',
  č: 'c',
  ę: 'e',
  ė: 'e',
  į: 'i',
  š: 's',
  ų: 'u',
  ū: 'u',
  ž: 'z',
  Ą: 'a',
  Č: 'c',
  Ę: 'e',
  Ė: 'e',
  Į: 'i',
  Š: 's',
  Ų: 'u',
  Ū: 'u',
  Ž: 'z',
};

/**
 * Converts a Lithuanian (or general) label into a clean ASCII kebab-case URL slug.
 */
export function slugifyLt(input: string): string {
  const replaced = input.replace(/[ąčęėįšųūžĄČĘĖĮŠŲŪŽ]/g, (ch) => LT_CHAR_MAP[ch] ?? ch);
  return replaced
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Normalizes a single URL path segment for comparison.
 */
export function normalizeSegment(raw: string): string {
  try {
    return slugifyLt(decodeURIComponent(raw));
  } catch {
    return slugifyLt(raw);
  }
}

/**
 * Builds a canonical hash string (e.g. "#archyvas/laiko-juosta", or "" for town root).
 */
export function buildHash(place: PlaceId, segments: string[] = []): string {
  const placeSlug = PLACE_SLUGS[place];
  if (!placeSlug) return '';
  const cleanSegments = segments
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .map((s) => encodeURIComponent(s));
  return cleanSegments.length > 0
    ? `#${placeSlug}/${cleanSegments.join('/')}`
    : `#${placeSlug}`;
}

/**
 * Parses a hash string (e.g. "#archyvas/laiko-juosta/seniai" or "#archive")
 * into `{ place, segments }`.
 */
export function parseHash(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '').replace(/\/+$/, '');
  if (!cleaned) {
    return { place: 'town', segments: [] };
  }

  const rawParts = cleaned.split('/').filter(Boolean);
  const firstRaw = rawParts[0] ?? '';
  let decodedFirst = firstRaw;
  try {
    decodedFirst = decodeURIComponent(firstRaw);
  } catch {
    // keep raw
  }

  const normalizedFirst = decodedFirst.toLowerCase();
  const sluggedFirst = slugifyLt(decodedFirst);
  const place =
    SLUG_TO_PLACE[normalizedFirst] ?? SLUG_TO_PLACE[sluggedFirst] ?? null;

  if (!place) {
    return { place: 'town', segments: [] };
  }

  const segments = rawParts.slice(1).map((part) => {
    try {
      return decodeURIComponent(part);
    } catch {
      return part;
    }
  });

  return { place, segments };
}

/**
 * Compares two routes for equality.
 */
export function routesEqual(a: AppRoute, b: AppRoute): boolean {
  if (a.place !== b.place) return false;
  if (a.segments.length !== b.segments.length) return false;
  return a.segments.every((seg, i) => seg === b.segments[i]);
}

/**
 * Finds an item by either its Lithuanian slugified name OR its stable `id` (case-insensitive).
 */
export function findBySlugOrId<T extends { id: string; name?: string; title?: string }>(
  items: readonly T[],
  segment: string | undefined
): T | null {
  if (!segment) return null;
  const rawLower = segment.toLowerCase();
  const normalized = normalizeSegment(segment);

  for (const item of items) {
    if (item.id.toLowerCase() === rawLower) return item;
    if (normalizeSegment(item.id) === normalized) return item;
    const label = item.name ?? item.title;
    if (label && slugifyLt(label) === normalized) return item;
  }
  return null;
}

/**
 * Returns the canonical Lithuanian URL slug for a named/titled item.
 */
export function getItemSlug(item: { id: string; name?: string; title?: string }): string {
  const label = item.name ?? item.title;
  return label ? slugifyLt(label) : slugifyLt(item.id);
}

/**
 * Helper for anchor clicks so normal left-clicks use SPA navigation while
 * Cmd/Ctrl/Shift/middle-click preserves native browser "open in new tab" behavior.
 */
export function isModifiedClick(e: React.MouseEvent): boolean {
  return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
}
