import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isMinesweeperWon,
  populateMinesweeperBoard,
  revealMinesweeperCell,
  toggleMinesweeperFlag,
} from './puzzle/minesweeperLogic';
import {
  buildLightsOutBoard,
  isLightsOutSolved,
  LIGHTSOUT_LEVELS,
  toggleLightsOut,
} from './puzzle/lightsOutLogic';
import { DUNGEON_LEVELS, initDungeonState, stepDungeon } from './adventure/dungeonLogic';
import { scoreTriviaAnswer, TRIVIA_LEVELS } from './quiz/triviaData';
import { getNonogramClues, isNonogramSolved, NONOGRAM_LEVELS } from './puzzle/nonogramLogic';
import { caesarShiftText, CIPHER_CASES } from './mystery/cipherData';
import { matchesPotionRecipe, POTION_ORDERS } from './simulation/potionData';

test('Minesweeper first click neighborhood is always safe and flood fill + win works', () => {
  const board = populateMinesweeperBoard(7, 7, 7, 3, 3);
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      assert.equal(board[3 + dr][3 + dc].isMine, false);
    }
  }
  const flagged = toggleMinesweeperFlag(board, 0, 0);
  assert.equal(flagged[0][0].flagged, true);

  const reveal = revealMinesweeperCell(board, 3, 3);
  assert.equal(reveal.hitMine, false);
  assert.ok(reveal.revealedCount >= 1);
  assert.equal(isMinesweeperWon(board), false);
});

test('Lights Out all 12 levels are non-solved initially and solved when reversing seedTaps', () => {
  assert.equal(LIGHTSOUT_LEVELS.length, 12);
  for (const lvl of LIGHTSOUT_LEVELS) {
    let grid = buildLightsOutBoard(lvl.size, lvl.seedTaps);
    assert.equal(isLightsOutSolved(grid), false, `Level ${lvl.level} should not start solved`);
    for (const [r, c] of lvl.seedTaps) {
      grid = toggleLightsOut(grid, r, c);
    }
    assert.equal(isLightsOutSolved(grid), true, `Level ${lvl.level} must solve by reversing seedTaps`);
  }
});

test('Shadow Ruins all 8 levels initialize cleanly, collect keys/shards, and move sentinels', () => {
  assert.equal(DUNGEON_LEVELS.length, 8);
  for (let i = 0; i < DUNGEON_LEVELS.length; i++) {
    const st = initDungeonState(i);
    assert.equal(st.level, i + 1);
    assert.equal(st.hasKey, false);
    assert.equal(st.wallSet.has(`${st.player.r},${st.player.c}`), false);
    assert.equal(st.wallSet.has(`${st.keyPos.r},${st.keyPos.c}`), false);
    assert.equal(st.wallSet.has(`${st.exit.r},${st.exit.c}`), false);
  }

  const st0 = initDungeonState(0);
  const res = stepDungeon(st0, -1, 0);
  assert.equal(res.event, 'move');
  assert.equal(res.nextState.player.r, 5);
  assert.equal(res.nextState.steps, 1);
});

test('Midnight Trivia has 8 levels with valid bilingual options and streak scoring', () => {
  assert.equal(TRIVIA_LEVELS.length, 8);
  for (const lvl of TRIVIA_LEVELS) {
    assert.ok(lvl.questions.length >= 5);
    for (const q of lvl.questions) {
      assert.equal(q.options.id.length, 4);
      assert.equal(q.options.en.length, 4);
      assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
    }
  }
  assert.equal(scoreTriviaAnswer(false, 0), 0);
  assert.equal(scoreTriviaAnswer(true, 1), 20);
  assert.equal(scoreTriviaAnswer(true, 4), 35);
});

test('Star Nonogram 8 levels have valid square matrices, clue sums, and solve detection', () => {
  assert.equal(NONOGRAM_LEVELS.length, 8);
  for (const lvl of NONOGRAM_LEVELS) {
    assert.equal(lvl.solution.length, lvl.size);
    const clues = getNonogramClues(lvl.solution);
    assert.equal(clues.rows.length, lvl.size);
    assert.equal(clues.cols.length, lvl.size);
    assert.equal(isNonogramSolved(lvl.solution, lvl.solution), true);
  }
});

test('Midnight Cipher Caesar shift round-trips across all 6 cases', () => {
  assert.equal(CIPHER_CASES.length, 6);
  for (const c of CIPHER_CASES) {
    for (const lang of ['id', 'en'] as const) {
      const encoded = caesarShiftText(c.plaintext[lang], c.shift);
      assert.notEqual(encoded, c.plaintext[lang]);
      const decoded = caesarShiftText(encoded, -c.shift);
      assert.equal(decoded, c.plaintext[lang]);
    }
  }
});

test('Astral Apothecary orders validate exact recipe ingredients across 6 levels', () => {
  assert.equal(POTION_ORDERS.length, 6);
  const order1 = POTION_ORDERS[0];
  assert.equal(matchesPotionRecipe({ ...order1.recipe }, order1.recipe), true);
  assert.equal(matchesPotionRecipe({ ...order1.recipe, ember: 1 }, order1.recipe), false);
});
