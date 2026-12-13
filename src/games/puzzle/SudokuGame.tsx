import React, { useMemo, useState } from 'react';
import { Eraser, Lightbulb, Pencil } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';
import {
  getSudokuConflicts,
  isSudokuSolved,
  parseSudokuString,
  SUDOKU_BANK,
} from './puzzleLogic';

export const SudokuGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  onScoreChange,
  onGameOver,
}) => {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const puzzleData = SUDOKU_BANK[puzzleIdx];
  const initialBoard = useMemo(() => parseSudokuString(puzzleData.puzzle), [puzzleData]);
  const solution = useMemo(() => parseSudokuString(puzzleData.solution), [puzzleData]);

  const [board, setBoard] = useState<number[]>(() => [...initialBoard]);
  const [notes, setNotes] = useState<Record<number, number[]>>({});
  const [selectedCell, setSelectedCell] = useState<number | null>(null);
  const [notesMode, setNotesMode] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);

  const conflicts = useMemo(() => getSudokuConflicts(board), [board]);

  const switchPuzzle = (idx: number) => {
    audioEngine.play('tap');
    const next = SUDOKU_BANK[idx];
    setPuzzleIdx(idx);
    setBoard(parseSudokuString(next.puzzle));
    setNotes({});
    setSelectedCell(null);
    setHintsUsed(0);
    onScoreChange(0);
  };

  const applyDigit = (digit: number) => {
    if (isPaused || selectedCell === null) return;
    if (initialBoard[selectedCell] !== 0) return;

    if (notesMode && digit !== 0) {
      audioEngine.play('tap');
      setNotes((prev) => {
        const cur = prev[selectedCell] ?? [];
        const nextList = cur.includes(digit)
          ? cur.filter((d) => d !== digit)
          : [...cur, digit].sort((a, b) => a - b);
        return { ...prev, [selectedCell]: nextList };
      });
      return;
    }

    const nextBoard = [...board];
    nextBoard[selectedCell] = digit;
    setBoard(nextBoard);
    if (digit !== 0) {
      setNotes((prev) => ({ ...prev, [selectedCell]: [] }));
      audioEngine.play(solution[selectedCell] === digit ? 'score' : 'tap');
    } else {
      audioEngine.play('tap');
    }

    const filledCorrect = nextBoard.filter((v, i) => initialBoard[i] === 0 && v === solution[i]).length;
    const liveScore = Math.max(0, filledCorrect * 10 - hintsUsed * 15);
    onScoreChange(liveScore);

    if (isSudokuSolved(nextBoard, solution)) {
      const totalEditable = initialBoard.filter((v) => v === 0).length;
      const finalScore = Math.max(100, totalEditable * 12 - hintsUsed * 25);
      onScoreChange(finalScore);
      onGameOver({ score: finalScore, won: true });
    }
  };

  const useHint = () => {
    if (isPaused) return;
    const targetIdx =
      selectedCell !== null && board[selectedCell] !== solution[selectedCell]
        ? selectedCell
        : board.findIndex((v, i) => v !== solution[i]);

    if (targetIdx === -1) return;
    audioEngine.play('hint');
    const nextBoard = [...board];
    nextBoard[targetIdx] = solution[targetIdx];
    const nextHints = hintsUsed + 1;
    setHintsUsed(nextHints);
    setBoard(nextBoard);
    setSelectedCell(targetIdx);

    if (isSudokuSolved(nextBoard, solution)) {
      const totalEditable = initialBoard.filter((v) => v === 0).length;
      const finalScore = Math.max(80, totalEditable * 12 - nextHints * 25);
      onScoreChange(finalScore);
      onGameOver({ score: finalScore, won: true });
    }
  };

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-3">
      {/* Puzzle selector */}
      <div className="w-full flex items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {SUDOKU_BANK.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => switchPuzzle(i)}
              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-semibold ${
                puzzleIdx === i
                  ? 'bg-[#6EB4FF] text-[#080D18]'
                  : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
              }`}
            >
              #{i + 1}
            </button>
          ))}
        </div>
        <span className="text-xs text-[#8996A8] font-mono-num">
          {language === 'id' ? 'Petunjuk' : 'Hints'}: {hintsUsed}
        </span>
      </div>

      {/* 9x9 Grid */}
      <div className="w-full aspect-square rounded-2xl bg-[#111827] border-2 border-[#6EB4FF]/30 overflow-hidden grid grid-cols-9">
        {board.map((val, idx) => {
          const r = Math.floor(idx / 9);
          const c = idx % 9;
          const fixed = initialBoard[idx] !== 0;
          const selected = selectedCell === idx;
          const isConflict = conflicts.has(idx);
          const cellNotes = notes[idx] ?? [];

          const borderClasses = [
            c % 3 === 2 && c < 8 ? 'border-r-2 border-r-[#6EB4FF]/40' : 'border-r border-r-white/10',
            r % 3 === 2 && r < 8 ? 'border-b-2 border-b-[#6EB4FF]/40' : 'border-b border-b-white/10',
          ].join(' ');

          return (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedCell(idx)}
              className={`flex items-center justify-center relative font-mono-num text-base sm:text-lg transition-colors ${borderClasses} ${
                selected
                  ? 'bg-[#6EB4FF]/25'
                  : isConflict
                    ? 'bg-rose-500/20'
                    : fixed
                      ? 'bg-[#172338]/70'
                      : 'bg-[#0D1526]'
              } ${
                isConflict
                  ? 'text-rose-300 font-bold'
                  : fixed
                    ? 'text-[#F5F7FB] font-bold'
                    : 'text-[#6EB4FF] font-semibold'
              }`}
            >
              {val !== 0 ? (
                val
              ) : cellNotes.length > 0 ? (
                <div className="grid grid-cols-3 w-full h-full p-0.5 text-[8px] leading-none text-[#8996A8] items-center justify-items-center">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                    <span key={n}>{cellNotes.includes(n) ? n : ''}</span>
                  ))}
                </div>
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Mode & Hint Controls */}
      <div className="w-full grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setNotesMode((n) => !n)}
          className={`min-h-[42px] rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 border ${
            notesMode
              ? 'bg-[#A78BFA]/20 border-[#A78BFA] text-[#A78BFA]'
              : 'bg-[#172338] border-white/10 text-[#F5F7FB]'
          }`}
        >
          <Pencil className="w-3.5 h-3.5" />
          {language === 'id' ? 'Catatan' : 'Notes'}
        </button>

        <button
          type="button"
          onClick={() => applyDigit(0)}
          className="min-h-[42px] rounded-xl bg-[#172338] border border-white/10 text-xs font-semibold text-[#F5F7FB] inline-flex items-center justify-center gap-1.5"
        >
          <Eraser className="w-3.5 h-3.5" />
          {language === 'id' ? 'Hapus' : 'Erase'}
        </button>

        <button
          type="button"
          onClick={useHint}
          className="min-h-[42px] rounded-xl bg-[#172338] border border-white/10 text-xs font-semibold text-[#4ADE80] inline-flex items-center justify-center gap-1.5"
        >
          <Lightbulb className="w-3.5 h-3.5" />
          {language === 'id' ? 'Petunjuk' : 'Hint'}
        </button>
      </div>

      {/* 1-9 Keypad */}
      <div className="w-full grid grid-cols-9 gap-1.5">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => applyDigit(num)}
            className="min-h-[46px] rounded-xl bg-[#172338] border border-white/10 text-base font-bold font-mono-num text-[#F5F7FB] hover:bg-[#6EB4FF] hover:text-[#080D18] transition-colors"
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SudokuGame;
