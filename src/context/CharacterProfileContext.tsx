import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  ADVISOR_CLASSES,
  AdvisorClassId,
  clampCharacterLevel,
} from '../data/advisorTypes';

export const CHARACTER_PROFILE_STORAGE_KEY = 'dnd_zemaiciai_character_profile_v1';

interface StoredCharacterProfile {
  level: number;
  classId: AdvisorClassId;
  updatedAt?: number;
}

interface CharacterProfileContextValue {
  characterLevel: number;
  selectedClassId: AdvisorClassId;
  isPersistedInStorage: boolean;
  setCharacterLevel: (level: number) => void;
  setSelectedClassId: (classId: AdvisorClassId) => void;
  setCharacterProfile: (level: number, classId: AdvisorClassId) => void;
}

const VALID_CLASS_IDS = new Set<string>(ADVISOR_CLASSES.map((c) => c.id));
const DEFAULT_PROFILE: StoredCharacterProfile = { level: 1, classId: 'Fighter' };

function parseProfileJson(raw: string | null): StoredCharacterProfile | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as { level?: unknown; classId?: unknown };
    const level = clampCharacterLevel(Number(parsed.level) || 1);
    const classId: AdvisorClassId =
      typeof parsed.classId === 'string' && VALID_CLASS_IDS.has(parsed.classId)
        ? (parsed.classId as AdvisorClassId)
        : DEFAULT_PROFILE.classId;
    return { level, classId };
  } catch {
    return null;
  }
}

function readStoredProfile(): { profile: StoredCharacterProfile; fromStorage: boolean } {
  if (typeof window === 'undefined') {
    return { profile: DEFAULT_PROFILE, fromStorage: false };
  }
  try {
    const fromLocal = parseProfileJson(
      window.localStorage.getItem(CHARACTER_PROFILE_STORAGE_KEY)
    );
    if (fromLocal) return { profile: fromLocal, fromStorage: true };
  } catch {
    // localStorage may be unavailable in restricted contexts
  }
  try {
    const fromSession = parseProfileJson(
      window.sessionStorage.getItem(CHARACTER_PROFILE_STORAGE_KEY)
    );
    if (fromSession) return { profile: fromSession, fromStorage: true };
  } catch {
    // Ignore sessionStorage errors
  }
  return { profile: DEFAULT_PROFILE, fromStorage: false };
}

function writeStoredProfile(profile: StoredCharacterProfile): boolean {
  if (typeof window === 'undefined') return false;
  const serialized = JSON.stringify({
    level: clampCharacterLevel(profile.level),
    classId: profile.classId,
    updatedAt: Date.now(),
  });
  let saved = false;
  try {
    window.localStorage.setItem(CHARACTER_PROFILE_STORAGE_KEY, serialized);
    saved = true;
  } catch {
    // Fall back to sessionStorage if localStorage is blocked
    try {
      window.sessionStorage.setItem(CHARACTER_PROFILE_STORAGE_KEY, serialized);
      saved = true;
    } catch {
      saved = false;
    }
  }
  return saved;
}

const CharacterProfileContext = createContext<CharacterProfileContextValue | null>(null);

export const CharacterProfileProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [profile, setProfile] = useState<StoredCharacterProfile>(
    () => readStoredProfile().profile
  );
  const [isPersistedInStorage, setIsPersistedInStorage] = useState<boolean>(
    () => readStoredProfile().fromStorage
  );

  // Persist to browser storage whenever profile changes
  useEffect(() => {
    const saved = writeStoredProfile(profile);
    setIsPersistedInStorage(saved);
  }, [profile]);

  // Keep multiple browser tabs/windows automatically in sync
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== CHARACTER_PROFILE_STORAGE_KEY) return;
      const incoming = parseProfileJson(event.newValue);
      if (incoming) {
        setProfile(incoming);
        setIsPersistedInStorage(true);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const setCharacterLevel = useCallback((next: number) => {
    const clamped = clampCharacterLevel(next);
    setProfile((prev) => {
      const updated: StoredCharacterProfile = { ...prev, level: clamped };
      writeStoredProfile(updated);
      return updated;
    });
  }, []);

  const setSelectedClassId = useCallback((next: AdvisorClassId) => {
    if (!VALID_CLASS_IDS.has(next)) return;
    setProfile((prev) => {
      const updated: StoredCharacterProfile = { ...prev, classId: next };
      writeStoredProfile(updated);
      return updated;
    });
  }, []);

  const setCharacterProfile = useCallback((level: number, classId: AdvisorClassId) => {
    if (!VALID_CLASS_IDS.has(classId)) return;
    const updated: StoredCharacterProfile = {
      level: clampCharacterLevel(level),
      classId,
    };
    writeStoredProfile(updated);
    setProfile(updated);
  }, []);

  return (
    <CharacterProfileContext.Provider
      value={{
        characterLevel: profile.level,
        selectedClassId: profile.classId,
        isPersistedInStorage,
        setCharacterLevel,
        setSelectedClassId,
        setCharacterProfile,
      }}
    >
      {children}
    </CharacterProfileContext.Provider>
  );
};

export function useCharacterProfile(): CharacterProfileContextValue {
  const ctx = useContext(CharacterProfileContext);
  if (!ctx) {
    throw new Error('useCharacterProfile must be used within CharacterProfileProvider');
  }
  return ctx;
}
