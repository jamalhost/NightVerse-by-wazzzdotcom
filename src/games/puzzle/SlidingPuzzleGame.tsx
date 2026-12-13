import React, { useState } from 'react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';
import {
  canSlideTile,
  generateSolvableSlidingBoard,
  isSlidingSolved,
  slideTile,
} from './puzzleLogic';

export const SlidingPuzzleGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  onScoreChange,
  onGameOver,
}) => {
  const [size, setSize] = useState<3 | 4>(3);
  const [tiles, setTiles] = useState<number[]>(() => generateSolvableSlidingBoard(3));
  const [moves, setMoves] = useState(0);

  const changeSize = (nextSize: 3 | 4) => {
    audioEngine.play('tap');
    setSize(nextSize);
    setTiles(generateSolvableSlidingBoard(nextSize));
    setMoves(0);
    onScoreChange(0);
  };

  const handleTileClick = (idx: number) => {
    if (isPaused) return;
    if (!canSlideTile(tiles, idx, size)) return;

    const next = slideTile(tiles, idx, size);
    const nextMoves = moves + 1;
    setTiles(next);
    setMoves(nextMoves);
    onScoreChange(nextMoves);
    audioEngine.play('tap', 1.15);
    audioEngine.vibrate(8);

    if (isSlidingSolved(next)) {
      onGameOver({ score: nextMoves, won: true });
    }
  };

  return (
    <div className="w-full max-w-sm flex flex-col items-center gap-4">
      <div className="w-full flex items-center justify-between">
        <div className="flex gap-2">
          {([3, 4] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => changeSize(s)}
              className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold ${
                size === s
                  ? 'bg-[#6EB4FF] text-[#080D18]'
                  : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
              }`}
            >
              {s}x{s}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono-num text-[#8996A8]">
          {language === 'id' ? 'Langkah' : 'Moves'}: <strong className="text-[#F5F7FB]">{moves}</strong>
        </span>
      </div>

      <div
        className={`w-full aspect-square rounded-2xl bg-[#111827] border border-white/10 p-3 grid gap-2.5 ${
          size === 3 ? 'grid-cols-3' : 'grid-cols-4'
        }`}
      >
        {tiles.map((val, idx) => {
          if (val === 0) {
            return <div key={`empty-${idx}`} className="rounded-xl bg-[#080D18]/60" />;
          }
          const movable = canSlideTile(tiles, idx, size);
          const inRightSpot = val === idx + 1;
          return (
            <button
              key={val}
              type="button"
              onClick={() => handleTileClick(idx)}
              className={`rounded-xl font-bold font-mono-num text-xl sm:text-2xl flex items-center justify-center border transition-colors ${
                inRightSpot
                  ? 'bg-[#4ADE80]/15 border-[#4ADE80]/40 text-[#4ADE80]'
                  : movable
                    ? 'bg-[#172338] border-[#6EB4FF]/40 text-[#F5F7FB] hover:bg-[#1E2E4A]'
                    : 'bg-[#172338] border-white/10 text-[#F5F7FB]'
              }`}
            >
              {val}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SlidingPuzzleGame;
