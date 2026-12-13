import type {
  AchievementDefinition,
  DailyChallenge,
  GameCategory,
  GameDefinition,
  GameResult,
  LocalizedText,
  PlayerProgress,
  PlayStreakState,
} from '../types';

export const SAVE_SCHEMA_VERSION = 2;

export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  // Smooth quadratic curve: L2=100, L3=250, L4=450, L5=700...
  return Math.round(50 * (level - 1) * level);
}

export function calculateLevelFromXp(xp: number): number {
  const safeXp = Math.max(0, Math.floor(xp));
  let level = 1;
  while (xpForLevel(level + 1) <= safeXp && level < 99) {
    level++;
  }
  return level;
}

export function getNightRank(level: number): LocalizedText {
  if (level >= 10) return { id: 'Legenda Kosmos', en: 'Cosmos Legend' };
  if (level >= 7) return { id: 'Penjaga Astral', en: 'Astral Keeper' };
  if (level >= 5) return { id: 'Penjelajah Bulan', en: 'Moon Walker' };
  if (level >= 3) return { id: 'Burung Hantu Malam', en: 'Night Owl' };
  return { id: 'Pengamat Bintang', en: 'Stargazer' };
}

export function getLevelProgress(xp: number): {
  level: number;
  currentLevelXp: number;
  nextLevelXp: number;
  xpIntoLevel: number;
  xpNeededForNext: number;
  percent: number;
} {
  const level = calculateLevelFromXp(xp);
  const currentLevelXp = xpForLevel(level);
  const nextLevelXp = xpForLevel(level + 1);
  const xpIntoLevel = Math.max(0, xp - currentLevelXp);
  const span = Math.max(1, nextLevelXp - currentLevelXp);
  return {
    level,
    currentLevelXp,
    nextLevelXp,
    xpIntoLevel,
    xpNeededForNext: Math.max(0, nextLevelXp - xp),
    percent: Math.min(100, Math.round((xpIntoLevel / span) * 100)),
  };
}

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getPreviousDateKey(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() - 1);
  return getLocalDateKey(dt);
}

export function updatePlayStreak(
  prevStreak: PlayStreakState | undefined,
  dateKey: string
): { nextStreak: PlayStreakState; streakBonusXp: number } {
  const prev = prevStreak ?? { currentDays: 0, longestDays: 0, lastPlayDateKey: '' };
  if (prev.lastPlayDateKey === dateKey) {
    const current = Math.max(1, prev.currentDays);
    return {
      nextStreak: {
        currentDays: current,
        longestDays: Math.max(prev.longestDays, current),
        lastPlayDateKey: dateKey,
      },
      streakBonusXp: 0,
    };
  }

  // Protect against clock backdating: ignore days earlier than lastPlayDateKey
  if (prev.lastPlayDateKey && dateKey < prev.lastPlayDateKey) {
    return { nextStreak: prev, streakBonusXp: 0 };
  }

  const yesterday = getPreviousDateKey(dateKey);
  const nextDays = prev.lastPlayDateKey === yesterday ? prev.currentDays + 1 : 1;
  const bonus = nextDays > 1 ? Math.min(50, nextDays * 10) : 0;

  return {
    nextStreak: {
      currentDays: nextDays,
      longestDays: Math.max(prev.longestDays, nextDays),
      lastPlayDateKey: dateKey,
    },
    streakBonusXp: bonus,
  };
}

export function hashDateKey(dateKey: string): number {
  let hash = 2166136261;
  for (let i = 0; i < dateKey.length; i++) {
    hash ^= dateKey.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export const DAILY_CHALLENGE_POOL: Array<Omit<DailyChallenge, 'dateKey'>> = [
  {
    id: 'dc-snake-80',
    gameId: 'snake',
    title: { id: 'Pemburu Bintang', en: 'Midnight Serpent' },
    description: { id: 'Capai minimal skor 80 di Snake.', en: 'Reach a score of 80 in Snake.' },
    targetScore: 80,
    xpReward: 75,
  },
  {
    id: 'dc-2048-256',
    gameId: '2048',
    title: { id: 'Gabungan Malam', en: 'Night Merger' },
    description: { id: 'Kumpulkan minimal 500 poin di 2048.', en: 'Score at least 500 points in 2048.' },
    targetScore: 500,
    xpReward: 80,
  },
  {
    id: 'dc-memory-win',
    gameId: 'memory-match',
    title: { id: 'Ingatan Tajam', en: 'Sharp Recall' },
    description: { id: 'Selesaikan satu papan Memory Match.', en: 'Complete a Memory Match board.' },
    targetScore: 1,
    xpReward: 70,
  },
  {
    id: 'dc-reaction-350',
    gameId: 'reaction-test',
    title: { id: 'Refleks Kilat', en: 'Midnight Reflex' },
    description: { id: 'Catat waktu reaksi di bawah 380 ms.', en: 'Record a reaction time under 380 ms.' },
    targetScore: 380,
    xpReward: 65,
  },
  {
    id: 'dc-ttt-win',
    gameId: 'tic-tac-toe',
    title: { id: 'Taktik Cerdas', en: 'Grid Tactician' },
    description: { id: 'Menangkan 1 ronde Tic Tac Toe melawan komputer.', en: 'Win 1 round of Tic Tac Toe against the computer.' },
    targetScore: 1,
    xpReward: 60,
  },
  {
    id: 'dc-breakout-120',
    gameId: 'breakout',
    title: { id: 'Penghancur Blok', en: 'Brick Breaker' },
    description: { id: 'Capai minimal 120 poin di Breakout.', en: 'Score at least 120 points in Breakout.' },
    targetScore: 120,
    xpReward: 80,
  },
  {
    id: 'dc-word-guess-win',
    gameId: 'word-guess',
    title: { id: 'Ahli Kata', en: 'Word Solver' },
    description: { id: 'Tebak kata rahasia dengan benar di Word Guess.', en: 'Correctly solve a Word Guess puzzle.' },
    targetScore: 1,
    xpReward: 75,
  },
  {
    id: 'dc-maze-clear',
    gameId: 'maze-escape',
    title: { id: 'Penjelajah Labirin', en: 'Labyrinth Runner' },
    description: { id: 'Keluar dari minimal 1 labirin di Maze Escape.', en: 'Escape at least 1 labyrinth in Maze Escape.' },
    targetScore: 1,
    xpReward: 75,
  },
  {
    id: 'dc-fishing-3',
    gameId: 'night-fishing',
    title: { id: 'Pemancing Tenang', en: 'Quiet Angler' },
    description: { id: 'Tangkap minimal 3 ikan di Night Fishing.', en: 'Catch at least 3 fish in Night Fishing.' },
    targetScore: 3,
    xpReward: 70,
  },
  {
    id: 'dc-starlight-1',
    gameId: 'starlight-connect',
    title: { id: 'Penjaga Rasi', en: 'Star Weaver' },
    description: { id: 'Selesaikan 1 rasi bintang di Starlight Connect.', en: 'Complete 1 constellation in Starlight Connect.' },
    targetScore: 1,
    xpReward: 65,
  },
  {
    id: 'dc-star-dodge-120',
    gameId: 'star-dodge',
    title: { id: 'Pilot Orbit', en: 'Orbit Pilot' },
    description: { id: 'Capai minimal 120 poin di Meteor Dodge.', en: 'Score at least 120 points in Meteor Dodge.' },
    targetScore: 120,
    xpReward: 80,
  },
  {
    id: 'dc-minesweeper-win',
    gameId: 'minesweeper',
    title: { id: 'Penjinak Ranjau', en: 'Mine Sweeper' },
    description: { id: 'Selesaikan satu papan di Night Minesweeper.', en: 'Clear a board in Night Minesweeper.' },
    targetScore: 1,
    xpReward: 85,
  },
  {
    id: 'dc-lights-out-1',
    gameId: 'lights-out',
    title: { id: 'Pengendali Cahaya', en: 'Light Keeper' },
    description: { id: 'Padamkan satu papan di Moonlight Switch.', en: 'Solve a board in Moonlight Switch.' },
    targetScore: 1,
    xpReward: 75,
  },
  {
    id: 'dc-dungeon-clear',
    gameId: 'dungeon-hop',
    title: { id: 'Pelarian Bayangan', en: 'Shadow Escape' },
    description: { id: 'Taklukkan minimal 1 lantai di Shadow Ruins.', en: 'Clear at least 1 floor in Shadow Ruins.' },
    targetScore: 1,
    xpReward: 85,
  },
  {
    id: 'dc-trivia-120',
    gameId: 'midnight-trivia',
    title: { id: 'Pencari Ilmu', en: 'Midnight Quizzer' },
    description: { id: 'Raih minimal 120 poin di Midnight Trivia.', en: 'Score at least 120 points in Midnight Trivia.' },
    targetScore: 120,
    xpReward: 70,
  },
  {
    id: 'dc-color-match-100',
    gameId: 'color-match',
    title: { id: 'Fokus Warna', en: 'Chroma Focus' },
    description: { id: 'Raih minimal 100 poin di Chroma Pulse.', en: 'Score at least 100 points in Chroma Pulse.' },
    targetScore: 100,
    xpReward: 70,
  },
  {
    id: 'dc-orbit-dash-100',
    gameId: 'orbit-dash',
    title: { id: 'Penjelajah Orbit', en: 'Orbit Runner' },
    description: { id: 'Raih minimal 100 poin di Orbit Dash.', en: 'Score at least 100 points in Orbit Dash.' },
    targetScore: 100,
    xpReward: 80,
  },
  {
    id: 'dc-nonogram-win',
    gameId: 'nonogram',
    title: { id: 'Seni Piksel', en: 'Pixel Weaver' },
    description: { id: 'Selesaikan satu papan di Star Nonogram.', en: 'Complete a puzzle in Star Nonogram.' },
    targetScore: 1,
    xpReward: 80,
  },
  {
    id: 'dc-void-jumper-200',
    gameId: 'void-jumper',
    title: { id: 'Lompatan Bulan', en: 'Lunar Ascent' },
    description: { id: 'Capai skor minimal 200 di Moon Leap.', en: 'Reach a score of 200 in Moon Leap.' },
    targetScore: 200,
    xpReward: 85,
  },
  {
    id: 'dc-cipher-break-win',
    gameId: 'cipher-break',
    title: { id: 'Dekoder Malam', en: 'Night Decoder' },
    description: { id: 'Buka minimal 1 transmisi di Midnight Cipher.', en: 'Decode a cipher transmission in Midnight Cipher.' },
    targetScore: 1,
    xpReward: 85,
  },
  {
    id: 'dc-potion-lab-100',
    gameId: 'potion-lab',
    title: { id: 'Racikan Astral', en: 'Astral Brewer' },
    description: { id: 'Sajikan ramuan bernilai minimal 100 poin di Astral Apothecary.', en: 'Score at least 100 points in Astral Apothecary.' },
    targetScore: 100,
    xpReward: 75,
  },
  {
    id: 'dc-breath-lantern-50',
    gameId: 'breath-lantern',
    title: { id: 'Napas Tenang', en: 'Calm Cadence' },
    description: { id: 'Selesaikan sesi tenang di Moonlight Breath.', en: 'Complete a calming session in Moonlight Breath.' },
    targetScore: 25,
    xpReward: 60,
  },
];

export function getDailyChallengeForDate(dateKey: string): DailyChallenge {
  const index = hashDateKey(dateKey) % DAILY_CHALLENGE_POOL.length;
  return {
    ...DAILY_CHALLENGE_POOL[index],
    dateKey,
  };
}

export function isDailyChallengeSatisfied(
  challenge: DailyChallenge,
  gameId: string,
  result: GameResult,
  gamesMap: Record<string, GameDefinition>
): boolean {
  if (challenge.gameId !== gameId) return false;
  const def = gamesMap[gameId];
  if (def?.lowerIsBetter) {
    return result.won && result.score > 0 && result.score <= challenge.targetScore;
  }
  if (challenge.targetScore === 1) {
    return result.won || result.score >= 1;
  }
  return result.score >= challenge.targetScore;
}

/**
 * Prevents repeatedly claiming the same date or backdating device clock
 * by tracking completedDates AND monotonic maxDateSeen + minimum cooldown.
 */
export function canClaimDailyChallenge(
  progress: PlayerProgress,
  dateKey: string,
  nowMs: number = Date.now()
): boolean {
  const dc = progress.dailyChallenge;
  if (dc.completedDates.includes(dateKey)) return false;
  if (dc.maxDateSeen && dateKey < dc.maxDateSeen) return false;
  if (dc.lastClaimedAt > 0 && nowMs - dc.lastClaimedAt < 60_000) return false;
  return true;
}

export function createInitialProgress(): PlayerProgress {
  return {
    schemaVersion: SAVE_SCHEMA_VERSION,
    xp: 0,
    level: 1,
    totalGamesPlayed: 0,
    unlockedAchievements: [],
    favorites: [],
    recentlyPlayed: [],
    perGameStats: {},
    gameSaves: {},
    dailyChallenge: {
      completedDates: [],
      lastClaimedAt: 0,
      maxDateSeen: getLocalDateKey(),
    },
    streak: {
      currentDays: 0,
      longestDays: 0,
      lastPlayDateKey: '',
    },
  };
}

export function evaluateAchievements(
  progress: PlayerProgress,
  achievements: AchievementDefinition[],
  gamesMap: Record<string, GameDefinition>
): string[] {
  const newlyUnlocked: string[] = [];

  for (const ach of achievements) {
    if (progress.unlockedAchievements.includes(ach.id)) continue;

    let met = false;
    switch (ach.conditionType) {
      case 'games_played':
        met = progress.totalGamesPlayed >= ach.targetValue;
        break;
      case 'unique_games':
        met = Object.keys(progress.perGameStats).length >= ach.targetValue;
        break;
      case 'category_plays': {
        if (!ach.targetCategory) break;
        const plays = Object.entries(progress.perGameStats).reduce((sum, [gid, stat]) => {
          return gamesMap[gid]?.category === ach.targetCategory ? sum + stat.plays : sum;
        }, 0);
        met = plays >= ach.targetValue;
        break;
      }
      case 'specific_game_win': {
        if (!ach.targetGameId) break;
        const stat = progress.perGameStats[ach.targetGameId];
        met = (stat?.wins ?? 0) >= ach.targetValue;
        break;
      }
      case 'daily_challenge':
        met = progress.dailyChallenge.completedDates.length >= ach.targetValue;
        break;
      case 'favorites_count':
        met = progress.favorites.length >= ach.targetValue;
        break;
      case 'level_reached':
        met = progress.level >= ach.targetValue;
        break;
      case 'streak_days':
        met = (progress.streak?.longestDays ?? 0) >= ach.targetValue;
        break;
    }

    if (met) {
      newlyUnlocked.push(ach.id);
    }
  }

  return newlyUnlocked;
}

export function applyGameResultToProgress(
  prev: PlayerProgress,
  gameId: string,
  result: GameResult,
  gamesMap: Record<string, GameDefinition>,
  achievements: AchievementDefinition[],
  now: Date = new Date()
): {
  nextProgress: PlayerProgress;
  xpEarned: number;
  isNewBest: boolean;
  newlyUnlockedAchievements: string[];
  dailyCompletedNow: boolean;
} {
  const def = gamesMap[gameId];
  const dateKey = getLocalDateKey(now);
  const nowIso = now.toISOString();

  const existingStat = prev.perGameStats[gameId] ?? {
    plays: 0,
    wins: 0,
    bestScore: null,
    lastPlayedAt: nowIso,
  };

  let isNewBest = false;
  let nextBest = existingStat.bestScore;
  if (result.score > 0 || !def?.lowerIsBetter) {
    if (existingStat.bestScore === null) {
      if (result.score > 0) {
        nextBest = result.score;
        isNewBest = true;
      }
    } else if (def?.lowerIsBetter) {
      if (result.score > 0 && result.score < existingStat.bestScore) {
        nextBest = result.score;
        isNewBest = true;
      }
    } else if (result.score > existingStat.bestScore) {
      nextBest = result.score;
      isNewBest = true;
    }
  }

  const { nextStreak, streakBonusXp } = updatePlayStreak(prev.streak, dateKey);

  const basePlayXp = result.xpEarned ?? (result.won ? 35 : 15);
  let totalXpEarned = basePlayXp + (isNewBest ? 15 : 0) + streakBonusXp;

  const daily = getDailyChallengeForDate(dateKey);
  let dailyCompletedNow = false;
  const nextCompletedDates = [...prev.dailyChallenge.completedDates];
  let nextLastClaimedAt = prev.dailyChallenge.lastClaimedAt;

  if (
    canClaimDailyChallenge(prev, dateKey, now.getTime()) &&
    isDailyChallengeSatisfied(daily, gameId, result, gamesMap)
  ) {
    dailyCompletedNow = true;
    nextCompletedDates.push(dateKey);
    nextLastClaimedAt = now.getTime();
    totalXpEarned += daily.xpReward;
  }

  const nextRecent = [gameId, ...prev.recentlyPlayed.filter((id) => id !== gameId)].slice(0, 8);
  const maxDateSeen =
    prev.dailyChallenge.maxDateSeen && prev.dailyChallenge.maxDateSeen > dateKey
      ? prev.dailyChallenge.maxDateSeen
      : dateKey;

  const intermediate: PlayerProgress = {
    ...prev,
    schemaVersion: SAVE_SCHEMA_VERSION,
    xp: prev.xp + totalXpEarned,
    level: calculateLevelFromXp(prev.xp + totalXpEarned),
    totalGamesPlayed: prev.totalGamesPlayed + 1,
    recentlyPlayed: nextRecent,
    perGameStats: {
      ...prev.perGameStats,
      [gameId]: {
        plays: existingStat.plays + 1,
        wins: existingStat.wins + (result.won ? 1 : 0),
        bestScore: nextBest,
        lastPlayedAt: nowIso,
      },
    },
    dailyChallenge: {
      completedDates: nextCompletedDates,
      lastClaimedAt: nextLastClaimedAt,
      maxDateSeen,
    },
    streak: nextStreak,
  };

  const newlyUnlocked = evaluateAchievements(intermediate, achievements, gamesMap);
  const bonusAchievementXp = newlyUnlocked.reduce((sum, id) => {
    const ach = achievements.find((a) => a.id === id);
    return sum + (ach?.xpReward ?? 0);
  }, 0);

  const finalXp = intermediate.xp + bonusAchievementXp;
  const nextProgress: PlayerProgress = {
    ...intermediate,
    xp: finalXp,
    level: calculateLevelFromXp(finalXp),
    unlockedAchievements: [...intermediate.unlockedAchievements, ...newlyUnlocked],
  };

  return {
    nextProgress,
    xpEarned: totalXpEarned + bonusAchievementXp,
    isNewBest,
    newlyUnlockedAchievements: newlyUnlocked,
    dailyCompletedNow,
  };
}

export function pickQuickPlayGame(
  games: GameDefinition[],
  category: GameCategory | 'ALL' = 'ALL',
  excludeGameId?: string
): GameDefinition | null {
  const pool = games.filter((g) => (category === 'ALL' ? true : g.category === category));
  if (pool.length === 0) return null;
  const filtered = pool.length > 1 && excludeGameId ? pool.filter((g) => g.id !== excludeGameId) : pool;
  const idx = Math.floor(Math.random() * filtered.length);
  return filtered[idx] ?? pool[0];
}
