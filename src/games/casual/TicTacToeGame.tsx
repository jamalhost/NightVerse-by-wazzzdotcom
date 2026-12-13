import React, { useEffect, useState } from 'react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';
import {
  checkTttWinner,
  chooseTttAiMove,
  type TttDifficulty,
  type TttMark,
} from './casualLogic';

export const TicTacToeGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  onScoreChange,
  onGameOver,
}) => {
  const [difficulty, setDifficulty] = useState<TttDifficulty>('medium');
  const [board, setBoard] = useState<TttMark[]>(Array(9).fill(null));
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [roundResult, setRoundResult] = useState<'X' | 'O' | 'draw' | null>(null);
  const [winLine, setWinLine] = useState<number[] | null>(null);
  const [sessionWins, setSessionWins] = useState(0);

  const resetRound = (nextDiff?: TttDifficulty) => {
    audioEngine.play('tap');
    if (nextDiff) setDifficulty(nextDiff);
    setBoard(Array(9).fill(null));
    setIsAiThinking(false);
    setRoundResult(null);
    setWinLine(null);
  };

  useEffect(() => {
    if (!isAiThinking || isPaused || roundResult) return;
    const t = setTimeout(() => {
      const move = chooseTttAiMove(board, difficulty);
      if (move === -1) {
        setIsAiThinking(false);
        return;
      }
      const next = [...board];
      next[move] = 'O';
      setBoard(next);
      setIsAiThinking(false);
      audioEngine.play('tap', 0.85);

      const check = checkTttWinner(next);
      if (check.winner) {
        setRoundResult(check.winner);
        setWinLine(check.line);
        if (check.winner === 'O') {
          onGameOver({ score: sessionWins, won: false });
        } else if (check.winner === 'draw') {
          onGameOver({ score: sessionWins, won: sessionWins > 0 });
        }
      }
    }, 360);
    return () => clearTimeout(t);
  }, [isAiThinking, isPaused, roundResult, board, difficulty, onGameOver, sessionWins]);

  const handleCellTap = (idx: number) => {
    if (isPaused || isAiThinking || roundResult || board[idx] !== null) return;
    const next = [...board];
    next[idx] = 'X';
    setBoard(next);
    audioEngine.play('tap', 1.15);
    audioEngine.vibrate(10);

    const check = checkTttWinner(next);
    if (check.winner) {
      setRoundResult(check.winner);
      setWinLine(check.line);
      if (check.winner === 'X') {
        const nextWins = sessionWins + 1;
        setSessionWins(nextWins);
        onScoreChange(nextWins);
        onGameOver({ score: nextWins, won: true });
      } else {
        onGameOver({ score: sessionWins, won: sessionWins > 0 });
      }
      return;
    }

    setIsAiThinking(true);
  };

  return (
    <div className="w-full max-w-sm flex flex-col items-center gap-4">
      <div className="w-full flex items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(
            [
              { id: 'easy', label: language === 'id' ? 'Santai' : 'Easy' },
              { id: 'medium', label: language === 'id' ? 'Sedang' : 'Balanced' },
              { id: 'hard', label: language === 'id' ? 'Sulit' : 'Unbeatable' },
            ] as const
          ).map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => resetRound(d.id)}
              className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold ${
                difficulty === d.id
                  ? 'bg-[#6EB4FF] text-[#080D18]'
                  : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono-num text-[#4ADE80]">
          {language === 'id' ? 'Menang' : 'Wins'}: {sessionWins}
        </span>
      </div>

      <p className="text-xs text-[#8996A8]">
        {isAiThinking
          ? language === 'id'
            ? 'Giliran komputer...'
            : 'Computer thinking...'
          : language === 'id'
            ? 'Giliranmu (X)'
            : 'Your turn (X)'}
      </p>

      <div className="w-full aspect-square rounded-2xl bg-[#111827] border border-white/10 p-3 grid grid-cols-3 gap-3">
        {board.map((cell, idx) => {
          const isWinCell = winLine?.includes(idx);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleCellTap(idx)}
              aria-label={`Cell ${idx + 1} ${cell ?? 'empty'}`}
              className={`rounded-2xl text-4xl font-bold flex items-center justify-center border transition-colors ${
                isWinCell
                  ? 'bg-[#4ADE80]/20 border-[#4ADE80] text-[#4ADE80]'
                  : 'bg-[#172338] border-white/10 hover:border-[#6EB4FF]/40'
              } ${cell === 'X' ? 'text-[#6EB4FF]' : 'text-[#A78BFA]'}`}
            >
              {cell}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TicTacToeGame;
