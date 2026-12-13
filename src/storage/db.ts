import type {
  NightverseSaveBundle,
  PlayerProfile,
  PlayerProgress,
  PlayerSettings,
} from '../types';
import { createInitialProgress, SAVE_SCHEMA_VERSION } from '../utils/progression';

const DB_NAME = 'nightverse_db';
const DB_VERSION = 1;
const STORE_NAME = 'kv_store';
const LOCAL_PREF_KEY = 'nightverse_quick_prefs';

export const DEFAULT_PROFILE: PlayerProfile = {
  username: 'NightPlayer',
  avatarId: 'crescent',
  createdAt: new Date().toISOString(),
};

export const DEFAULT_SETTINGS: PlayerSettings = {
  language: 'id',
  masterVolume: 0.75,
  musicVolume: 0.45,
  sfxVolume: 0.85,
  muted: false,
  ambientMusicEnabled: false,
  vibration: true,
  reducedMotion: false,
  quickPlayCategory: 'ALL',
};

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('IndexedDB open error'));
  });
}

async function idbGet<T>(key: string): Promise<T | null> {
  try {
    const db = await openDatabase();
    return await new Promise<T | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

async function idbSet<T>(key: string, value: T): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(value, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Fallback to localStorage mirror for settings/profile if IDB unavailable
    try {
      localStorage.setItem(`nv_fallback_${key}`, JSON.stringify(value));
    } catch {
      // ignore storage quota
    }
  }
}

function readFallback<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(`nv_fallback_${key}`);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function migrateProgress(raw: unknown): PlayerProgress {
  const base = createInitialProgress();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<PlayerProgress>;
  return {
    schemaVersion: SAVE_SCHEMA_VERSION,
    xp: typeof r.xp === 'number' && r.xp >= 0 ? r.xp : base.xp,
    level: typeof r.level === 'number' && r.level >= 1 ? r.level : base.level,
    totalGamesPlayed:
      typeof r.totalGamesPlayed === 'number' && r.totalGamesPlayed >= 0
        ? r.totalGamesPlayed
        : base.totalGamesPlayed,
    unlockedAchievements: Array.isArray(r.unlockedAchievements) ? r.unlockedAchievements : [],
    favorites: Array.isArray(r.favorites) ? r.favorites : [],
    recentlyPlayed: Array.isArray(r.recentlyPlayed) ? r.recentlyPlayed : [],
    perGameStats: r.perGameStats && typeof r.perGameStats === 'object' ? r.perGameStats : {},
    gameSaves: r.gameSaves && typeof r.gameSaves === 'object' ? r.gameSaves : {},
    dailyChallenge:
      r.dailyChallenge && typeof r.dailyChallenge === 'object'
        ? {
            completedDates: Array.isArray(r.dailyChallenge.completedDates)
              ? r.dailyChallenge.completedDates
              : [],
            lastClaimedAt:
              typeof r.dailyChallenge.lastClaimedAt === 'number'
                ? r.dailyChallenge.lastClaimedAt
                : 0,
            maxDateSeen:
              typeof r.dailyChallenge.maxDateSeen === 'string'
                ? r.dailyChallenge.maxDateSeen
                : base.dailyChallenge.maxDateSeen,
          }
        : base.dailyChallenge,
    streak:
      r.streak && typeof r.streak === 'object'
        ? {
            currentDays:
              typeof r.streak.currentDays === 'number' && r.streak.currentDays >= 0
                ? r.streak.currentDays
                : 0,
            longestDays:
              typeof r.streak.longestDays === 'number' && r.streak.longestDays >= 0
                ? r.streak.longestDays
                : 0,
            lastPlayDateKey:
              typeof r.streak.lastPlayDateKey === 'string' ? r.streak.lastPlayDateKey : '',
          }
        : base.streak,
  };
}

export async function loadAllLocalData(): Promise<{
  profile: PlayerProfile;
  settings: PlayerSettings;
  progress: PlayerProgress;
}> {
  const [storedProfile, storedSettings, storedProgress] = await Promise.all([
    idbGet<PlayerProfile>('profile'),
    idbGet<PlayerSettings>('settings'),
    idbGet<PlayerProgress>('progress'),
  ]);

  let quickPref: Partial<PlayerSettings> = {};
  try {
    const raw = localStorage.getItem(LOCAL_PREF_KEY);
    if (raw) quickPref = JSON.parse(raw) as Partial<PlayerSettings>;
  } catch {
    // ignore
  }

  const profile = storedProfile ?? readFallback<PlayerProfile>('profile') ?? DEFAULT_PROFILE;
  const settings: PlayerSettings = {
    ...DEFAULT_SETTINGS,
    ...quickPref,
    ...(storedSettings ?? readFallback<PlayerSettings>('settings') ?? {}),
  };
  const progress = migrateProgress(storedProgress ?? readFallback<PlayerProgress>('progress'));

  return { profile, settings, progress };
}

export async function saveProfile(profile: PlayerProfile): Promise<void> {
  await idbSet('profile', profile);
}

export async function saveSettings(settings: PlayerSettings): Promise<void> {
  try {
    localStorage.setItem(
      LOCAL_PREF_KEY,
      JSON.stringify({ language: settings.language, reducedMotion: settings.reducedMotion })
    );
  } catch {
    // ignore
  }
  await idbSet('settings', settings);
}

export async function saveProgress(progress: PlayerProgress): Promise<void> {
  await idbSet('progress', progress);
}

export async function resetAllData(): Promise<{
  profile: PlayerProfile;
  settings: PlayerSettings;
  progress: PlayerProgress;
}> {
  const freshProfile = { ...DEFAULT_PROFILE, createdAt: new Date().toISOString() };
  const freshProgress = createInitialProgress();
  await Promise.all([saveProfile(freshProfile), saveProgress(freshProgress)]);
  const current = await loadAllLocalData();
  return {
    profile: freshProfile,
    settings: current.settings,
    progress: freshProgress,
  };
}

export function buildExportBundle(
  profile: PlayerProfile,
  settings: PlayerSettings,
  progress: PlayerProgress
): NightverseSaveBundle {
  return {
    schemaVersion: SAVE_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    profile,
    settings,
    progress,
  };
}

export function parseImportBundle(jsonText: string): NightverseSaveBundle | null {
  try {
    const parsed = JSON.parse(jsonText) as Partial<NightverseSaveBundle>;
    if (!parsed || typeof parsed !== 'object') return null;
    if (!parsed.profile || !parsed.progress) return null;

    const profile: PlayerProfile = {
      username:
        typeof parsed.profile.username === 'string' && parsed.profile.username.trim()
          ? parsed.profile.username.trim().slice(0, 24)
          : DEFAULT_PROFILE.username,
      avatarId:
        typeof parsed.profile.avatarId === 'string'
          ? parsed.profile.avatarId
          : DEFAULT_PROFILE.avatarId,
      createdAt:
        typeof parsed.profile.createdAt === 'string'
          ? parsed.profile.createdAt
          : new Date().toISOString(),
    };

    const settings: PlayerSettings = {
      ...DEFAULT_SETTINGS,
      ...(parsed.settings ?? {}),
    };

    const progress = migrateProgress(parsed.progress);

    return {
      schemaVersion: SAVE_SCHEMA_VERSION,
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : new Date().toISOString(),
      profile,
      settings,
      progress,
    };
  } catch {
    return null;
  }
}
