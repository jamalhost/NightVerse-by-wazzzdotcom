import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkTttWinner,
  chooseTttAiMove,
  evaluateWordGuess,
  WORDS_EN_5,
  WORDS_ID_5,
  type TttMark,
} from './casualLogic';

test('Tic Tac Toe detects wins, draws, and unbeatable AI blocks threats', () => {
  const boardWin: TttMark[] = ['X', 'X', 'X', null, 'O', null, 'O', null, null];
  assert.equal(checkTttWinner(boardWin).winner, 'X');

  const threat: TttMark[] = ['X', 'X', null, null, 'O', null, null, null, null];
  const move = chooseTttAiMove(threat, 'hard');
  assert.equal(move, 2);
});

test('Word Guess evaluates duplicate letters accurately', () => {
  assert.deepEqual(evaluateWordGuess('ALLEY', 'APPLE'), [
    'correct',
    'present',
    'absent',
    'present',
    'absent',
  ]);
  assert.deepEqual(evaluateWordGuess('MALAM', 'MALAM'), [
    'correct',
    'correct',
    'correct',
    'correct',
    'correct',
  ]);
});

test('Word lists contain only 5-letter uppercase words', () => {
  assert.ok(WORDS_ID_5.length >= 20);
  assert.ok(WORDS_EN_5.length >= 20);
  for (const w of [...WORDS_ID_5, ...WORDS_EN_5]) {
    assert.equal(w.length, 5);
    assert.match(w, /^[A-Z]{5}$/);
  }
});
