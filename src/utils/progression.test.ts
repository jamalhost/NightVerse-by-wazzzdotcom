import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyGameResultToProgress,
  calculateLevelFromXp,
  canClaimDailyChallenge,
  createInitialProgress,
  getDailyChallengeForDate,
  getLevelProgress,
  pickQuickPlayGame,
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
];

test('XP and level curve computes monotonically', () => {
  assert.equal(xpForLevel(1), 0);
  assert.equal(xpForLevel(2), 100);
  assert.equal(calculateLevelFromXp(0), 1);
  assert.equal(calculateLevelFromXp(99), 1);
  assert.equal(calculateLevelFromXp(100), 2);
  const lp = getLevelProgress(150);
  assert.equal(lp.level, 2);
  assert.equal(lp.xpIntoLevel, 50);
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

test('applyGameResultToProgress updates best score, lowerIsBetter, and unlocks achievements', () => {
  const initial = createInitialProgress();
  const res1 = applyGameResultToProgress(
    initial,
    'snake',
    { score: 50, won: true },
    MOCK_GAMES,
    MOCK_ACHIEVEMENTS,
    new Date('2026-12-13T22:00:00Z')
  );
  assert.equal(res1.isNewBest, true);
  assert.equal(res1.nextProgress.perGameStats.snake.bestScore, 50);
  assert.equal(res1.newlyUnlockedAchievements.includes('first-game'), true);
  assert.ok(res1.nextProgress.xp >= 85);

  const res2 = applyGameResultToProgress(
    res1.nextProgress,
    'reaction-test',
    { score: 310, won: true },
    MOCK_GAMES,
    MOCK_ACHIEVEMENTS,
    new Date('2026-12-13T22:05:00Z')
  );
  const res3 = applyGameResultToProgress(
    res2.nextProgress,
    'reaction-test',
    { score: 240, won: true },
    MOCK_GAMES,
    MOCK_ACHIEVEMENTS,
    new Date('2026-12-13T22:06:00Z')
  );
  assert.equal(res3.isNewBest, true);
  assert.equal(res3.nextProgress.perGameStats['reaction-test'].bestScore, 240);
});

test('pickQuickPlayGame respects category filter', () => {
  const list = Object.values(MOCK_GAMES);
  const picked = pickQuickPlayGame(list, 'CASUAL');
  assert.equal(picked?.id, 'reaction-test');
});
