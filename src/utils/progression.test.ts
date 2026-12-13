import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyGameResultToProgress,
  calculateLevelFromXp,
  canClaimDailyChallenge,
  createInitialProgress,
  getDailyChallengeForDate,
  getLevelProgress,
  getNightRank,
  pickQuickPlayGame,
  updatePlayStreak,
  xpForLevel,
} from './progression';
import type { AchievementDefinition, GameDefinition } from '../types';

const MOCK_GAMES: Record<string, GameDefinition> = {
  snake: {
    id: 'snake',
    title: { id: 'Snake', en: 'Snake' },
    description: { id: 'Ular klasik', en: 'Classic snake' },
    category: 'ARCADE',
    difficulty: 'easy',
    status: 'featured',
    scoreUnit: 'pts',
    instructions: { id: ['Makan bintang'], en: ['Eat stars'] },
    controlsHint: { id: 'Swipe', en: 'Swipe' },
    accentColor: '#6EB4FF',
    estimatedMinutes: 3,
  },
  'reaction-test': {
    id: 'reaction-test',
    title: { id: 'Reaction', en: 'Reaction' },
    description: { id: 'Uji refleks', en: 'Reflex test' },
    category: 'CASUAL',
    difficulty: 'easy',
    status: 'available',
    scoreUnit: 'ms',
    lowerIsBetter: true,
    instructions: { id: ['Tap'], en: ['Tap'] },
    controlsHint: { id: 'Tap', en: 'Tap' },
    accentColor: '#4ADE80',
    estimatedMinutes: 1,
  },
};

const MOCK_ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'first-game',
    title: { id: 'First Game', en: 'First Game' },
    description: { id: 'Play 1 game', en: 'Play 1 game' },
    xpReward: 50,
    icon: 'Star',
    conditionType: 'games_played',
    targetValue: 1,
  },
  {
    id: 'streak-3',
    title: { id: 'Nightly Ritual', en: 'Nightly Ritual' },
    description: { id: '3-day streak', en: '3-day streak' },
    xpReward: 120,
    icon: 'Zap',
    conditionType: 'streak_days',
    targetValue: 3,
  },
];

test('XP, level curve, and Night Rank compute monotonically', () => {
  assert.equal(xpForLevel(1), 0);
  assert.equal(xpForLevel(2), 100);
  assert.equal(calculateLevelFromXp(0), 1);
  assert.equal(calculateLevelFromXp(99), 1);
  assert.equal(calculateLevelFromXp(100), 2);
  const lp = getLevelProgress(150);
  assert.equal(lp.level, 2);
  assert.equal(lp.xpIntoLevel, 50);
  assert.equal(getNightRank(1).en, 'Stargazer');
  assert.equal(getNightRank(5).en, 'Moon Walker');
  assert.equal(getNightRank(10).en, 'Cosmos Legend');
});

test('Play streak increments on consecutive days, blocks backdating, and resets after gap', () => {
  const s1 = updatePlayStreak(undefined, '2026-12-10');
  assert.equal(s1.nextStreak.currentDays, 1);
  assert.equal(s1.streakBonusXp, 0);

  const sSameDay = updatePlayStreak(s1.nextStreak, '2026-12-10');
  assert.equal(sSameDay.nextStreak.currentDays, 1);
  assert.equal(sSameDay.streakBonusXp, 0);

  const s2 = updatePlayStreak(sSameDay.nextStreak, '2026-12-11');
  assert.equal(s2.nextStreak.currentDays, 2);
  assert.equal(s2.streakBonusXp, 20);

  // Backdating guard
  const sBack = updatePlayStreak(s2.nextStreak, '2026-12-09');
  assert.equal(sBack.nextStreak.currentDays, 2);

  // Gap resets currentDays while keeping longestDays
  const sGap = updatePlayStreak(s2.nextStreak, '2026-12-15');
  assert.equal(sGap.nextStreak.currentDays, 1);
  assert.equal(sGap.nextStreak.longestDays, 2);
});

test('Daily challenge is deterministic per dateKey and blocks double claims', () => {
  const d1 = getDailyChallengeForDate('2026-12-13');
  const d2 = getDailyChallengeForDate('2026-12-13');
  assert.equal(d1.id, d2.id);

  const progress = createInitialProgress();
  assert.equal(canClaimDailyChallenge(progress, '2026-12-13', 100000), true);
  progress.dailyChallenge.completedDates.push('2026-12-13');
  progress.dailyChallenge.maxDateSeen = '2026-12-13';
  assert.equal(canClaimDailyChallenge(progress, '2026-12-13', 200000), false);
  // Backdating device clock is blocked
  assert.equal(canClaimDailyChallenge(progress, '2026-12-12', 200000), false);
});

test('applyGameResultToProgress updates best score, streak achievements, and lowerIsBetter', () => {
  const initial = createInitialProgress();
  const res1 = applyGameResultToProgress(
    initial,
    'snake',
    { score: 50, won: true },
    MOCK_GAMES,
    MOCK_ACHIEVEMENTS,
    new Date('2026-12-13T12:00:00')
  );
  assert.equal(res1.isNewBest, true);
  assert.equal(res1.nextProgress.perGameStats.snake.bestScore, 50);
  assert.equal(res1.newlyUnlockedAchievements.includes('first-game'), true);
  assert.equal(res1.nextProgress.streak.currentDays, 1);

  const resDay2 = applyGameResultToProgress(
    res1.nextProgress,
    'reaction-test',
    { score: 310, won: true },
    MOCK_GAMES,
    MOCK_ACHIEVEMENTS,
    new Date('2026-12-14T12:00:00')
  );
  const resDay3 = applyGameResultToProgress(
    resDay2.nextProgress,
    'reaction-test',
    { score: 240, won: true },
    MOCK_GAMES,
    MOCK_ACHIEVEMENTS,
    new Date('2026-12-15T12:00:00')
  );
  assert.equal(resDay3.isNewBest, true);
  assert.equal(resDay3.nextProgress.perGameStats['reaction-test'].bestScore, 240);
  assert.equal(resDay3.nextProgress.streak.currentDays, 3);
  assert.equal(resDay3.newlyUnlockedAchievements.includes('streak-3'), true);
});

test('pickQuickPlayGame respects category filter', () => {
  const list = Object.values(MOCK_GAMES);
  const picked = pickQuickPlayGame(list, 'CASUAL');
  assert.equal(picked?.id, 'reaction-test');
});
