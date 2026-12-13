export type Language = 'id' | 'en';

export type GameCategory =
  | 'ARCADE'
  | 'PUZZLE'
  | 'ADVENTURE'
  | 'MYSTERY'
  | 'SIMULATION'
  | 'RELAXING'
  | 'QUIZ'
  | 'CASUAL';

export type GameDifficulty = 'easy' | 'medium' | 'hard';

export type GameStatus = 'available' | 'featured' | 'new';

export type ScoreUnit =
  | 'pts'
  | 'ms'
  | 'moves'
  | 'wins'
  | 'cases'
  | 'fish'
  | 'harvest'
  | 'stars'
  | 'floors'
  | 'waves';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface GameDefinition {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  category: GameCategory;
  difficulty: GameDifficulty;
  status: GameStatus;
  scoreUnit: ScoreUnit;
  lowerIsBetter?: boolean;
  instructions: {
    id: string[];
    en: string[];
  };
  controlsHint: LocalizedText;
  accentColor: string;
  coverImage?: string;
  estimatedMinutes: number;
}

export interface GameComponentProps {
  gameId: string;
  language: Language;
  isPaused: boolean;
  restartKey: number;
  savedState?: unknown;
  onSaveState?: (state: unknown) => void;
  onScoreChange: (score: number) => void;
  onGameOver: (result: GameResult) => void;
  onPauseRequest?: () => void;
}

export interface GameResult {
  score: number;
  won: boolean;
  xpEarned?: number;
  metrics?: Record<string, string | number>;
  completedObjective?: boolean;
}

export interface AchievementDefinition {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  xpReward: number;
  icon: string;
  conditionType:
    | 'games_played'
    | 'unique_games'
    | 'category_plays'
    | 'specific_game_win'
    | 'daily_challenge'
    | 'favorites_count'
    | 'level_reached'
    | 'streak_days';
  targetValue: number;
  targetCategory?: GameCategory;
  targetGameId?: string;
}

export interface DailyChallenge {
  dateKey: string;
  id: string;
  gameId: string;
  title: LocalizedText;
  description: LocalizedText;
  targetScore: number;
  xpReward: number;
}

export interface PlayerProfile {
  username: string;
  avatarId: string;
  createdAt: string;
}

export interface PlayerSettings {
  language: Language;
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
  ambientMusicEnabled: boolean;
  vibration: boolean;
  reducedMotion: boolean;
  quickPlayCategory: GameCategory | 'ALL';
}

export interface PerGameStat {
  plays: number;
  wins: number;
  bestScore: number | null;
  lastPlayedAt: string;
}

export interface DailyChallengeState {
  completedDates: string[];
  lastClaimedAt: number;
  maxDateSeen: string;
}

export interface PlayStreakState {
  currentDays: number;
  longestDays: number;
  lastPlayDateKey: string;
}

export interface PlayerProgress {
  schemaVersion: number;
  xp: number;
  level: number;
  totalGamesPlayed: number;
  unlockedAchievements: string[];
  favorites: string[];
  recentlyPlayed: string[];
  perGameStats: Record<string, PerGameStat>;
  gameSaves: Record<string, unknown>;
  dailyChallenge: DailyChallengeState;
  streak: PlayStreakState;
}

export interface NightverseSaveBundle {
  schemaVersion: number;
  exportedAt: string;
  profile: PlayerProfile;
  settings: PlayerSettings;
  progress: PlayerProgress;
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'games'; category?: GameCategory | 'ALL' }
  | { page: 'details'; gameId: string }
  | { page: 'play'; gameId: string }
  | { page: 'achievements' }
  | { page: 'profile' }
  | { page: 'settings' }
  | { page: 'offline' };
