import test from 'node:test';
import assert from 'node:assert/strict';
import { generateMaze, isMazeSolvable } from './mazeLogic';

test('Generated mazes across multiple sizes are always solvable', () => {
  for (const [cols, rows] of [
    [7, 7],
    [11, 11],
    [15, 13],
  ]) {
    const maze = generateMaze(cols, rows);
    assert.equal(isMazeSolvable(maze), true);
  }
});
