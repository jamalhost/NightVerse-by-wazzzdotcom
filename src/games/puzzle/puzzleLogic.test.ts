import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canMove2048,
  generateSolvableSlidingBoard,
  getSudokuConflicts,
  isSlidingSolvable,
  isSlidingSolved,
  isSudokuSolved,
  move2048,
  parseSudokuString,
  slideTile,
  SUDOKU_BANK,
} from './puzzleLogic';

test('2048 merges adjacent equal tiles once per slide and detects 2048', () => {
  const grid = [
    [2, 2, 2, 2],
    [0, 0, 0, 0],
    [1024, 1024, 0, 0],
    [0, 0, 0, 0],
  ];
  const res = move2048(grid, 'left');
  assert.deepEqual(res.grid[0], [4, 4, 0, 0]);
  assert.deepEqual(res.grid[2], [2048, 0, 0, 0]);
  assert.equal(res.gained, 2056);
  assert.equal(res.reached2048, true);
  assert.equal(canMove2048(res.grid), true);
});

test('2048 detects no available moves on locked board', () => {
  const locked = [
    [2, 4, 2, 4],
    [4, 2, 4, 2],
    [2, 4, 2, 4],
    [4, 2, 4, 2],
  ];
  assert.equal(canMove2048(locked), false);
});

test('Sudoku bank solutions have zero conflicts and match all clue digits', () => {
  assert.equal(SUDOKU_BANK.length, 12);
  for (const item of SUDOKU_BANK) {
    const clue = parseSudokuString(item.puzzle);
    const sol = parseSudokuString(item.solution);
    assert.equal(clue.length, 81);
    assert.equal(sol.length, 81);
    assert.equal(getSudokuConflicts(sol).size, 0);
    assert.equal(isSudokuSolved(sol, sol), true);
    for (let i = 0; i < 81; i++) {
      assert.ok(sol[i] >= 1 && sol[i] <= 9, `Invalid digit in ${item.id}`);
      if (clue[i] !== 0) {
        assert.equal(clue[i], sol[i], `Clue mismatch at ${i} in ${item.id}`);
      }
    }
  }
  const broken = parseSudokuString(SUDOKU_BANK[0].solution);
  broken[0] = broken[1];
  assert.ok(getSudokuConflicts(broken).size >= 2);
});

test('Sliding puzzle generator always yields solvable non-solved board and slides correctly', () => {
  for (const size of [3, 4]) {
    const board = generateSolvableSlidingBoard(size);
    assert.equal(isSlidingSolvable(board, size), true);
    assert.equal(isSlidingSolved(board), false);
  }
  const almost = [1, 2, 3, 4, 5, 6, 7, 0, 8];
  const solved = slideTile(almost, 8, 3);
  assert.equal(isSlidingSolved(solved), true);
});
