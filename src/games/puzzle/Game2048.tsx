import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';
import { canMove2048, init2048, move2048, spawnTile2048, type Direction, type Grid2048 } from './puzzleLogic';

const TILE_COLORS: Record<number, string> = {
  0: 'bg-[#0D1526] text-transparent',
  2: 'bg-[#1B2842] text-[#F5F7FB]',
  4: 'bg-[#223354] text-[#F5F7FB]',
  8: 'bg-[#2B4370] text-[#6EB4FF]',
  16: 'bg-[#34548C] text-[#F5F7FB]',
  32: 'bg-[#465EA3] text-[#F5F7FB]',
  64: 'bg-[#5A54B5] text-[#F5F7FB]',
  128: 'bg-[#6EB4FF]/30 text-[#6EB4FF] border border-[#6EB4FF]/50',
  256: 'bg-[#6EB4FF]/50 text-white border border-[#6EB4FF]/60',
  512: 'bg-[#A78BFA]/45 text-white border border-[#A78BFA]/70',
  1024: 'bg-[#A78BFA] text-[#080D18]',
  2048: 'bg-[#4ADE80] text-[#080D18]',
};

export const Game2048: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  onScoreChange,
  onGameOver,
}) => {
  const [grid, setGrid] = useState<Grid2048>(() => init2048());
  const [score, setScore] = useState(0);
  const [won2048, setWon2048] = useState(false);
  const [ended, setEnded] = useState(false);
  const touchRef = useRef<{ x: number; y: number } | null>(null);

  const applyMove = useCallback(
    (dir: Direction) => {
      if (isPaused || ended) return;
      const res = move2048(grid, dir);
      if (!res.moved) return;

      const withSpawn = spawnTile2048(res.grid);
      const nextScore = score + res.gained;
      setGrid(withSpawn);
      setScore(nextScore);
      onScoreChange(nextScore);

      if (res.gained > 0) {
        audioEngine.play('merge');
        audioEngine.vibrate(10);
      } else {
        audioEngine.play('tap');
      }

      if (res.reached2048 && !won2048) {
        setWon2048(true);
        audioEngine.play('win');
      }

      if (!canMove2048(withSpawn)) {
        setEnded(true);
        onGameOver({ score: nextScore, won: res.reached2048 || won2048 || nextScore >= 500 });
      }
    },
    [isPaused, ended, grid, score, won2048, onScoreChange, onGameOver]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') {
        e.preventDefault();
        applyMove('up');
      } else if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') {
        e.preventDefault();
        applyMove('down');
      } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        e.preventDefault();
        applyMove('left');
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        e.preventDefault();
        applyMove('right');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [applyMove]);

  return (
    <div className="w-full max-w-sm flex flex-col items-center gap-4">
      <div className="w-full flex items-center justify-between text-xs text-[#8996A8]">
        <span>{won2048 ? (language === 'id' ? '2048 Tercapai!' : '2048 Reached!') : 'Target: 2048'}</span>
        <span className="font-mono-num text-[#6EB4FF]">{score} pts</span>
      </div>

      <div
        data-testid="grid-2048"
        onTouchStart={(e) => {
          touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          if (!touchRef.current) return;
          const dx = e.changedTouches[0].clientX - touchRef.current.x;
          const dy = e.changedTouches[0].clientY - touchRef.current.y;
          touchRef.current = null;
          if (Math.abs(dx) < 20 && Math.abs(dy) < 20) return;
          if (Math.abs(dx) > Math.abs(dy)) applyMove(dx > 0 ? 'right' : 'left');
          else applyMove(dy > 0 ? 'down' : 'up');
        }}
        className="w-full aspect-square rounded-2xl bg-[#172338] border border-white/10 p-3 grid grid-cols-4 gap-2.5 touch-none"
      >
        {grid.flat().map((val, idx) => (
          <div
            key={idx}
            className={`rounded-xl flex items-center justify-center font-bold font-mono-num transition-colors duration-150 ${
              val >= 1024 ? 'text-lg' : val >= 128 ? 'text-xl' : 'text-2xl'
            } ${TILE_COLORS[val] ?? 'bg-[#6EB4FF] text-[#080D18]'}`}
          >
            {val > 0 ? val : ''}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 w-44">
        <div />
        <button
          type="button"
          aria-label="Up"
          onClick={() => applyMove('up')}
          className="min-h-[44px] rounded-xl bg-[#172338] border border-white/10 flex items-center justify-center hover:bg-[#1E2E4A]"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
        <div />
        <button
          type="button"
          aria-label="Left"
          onClick={() => applyMove('left')}
          className="min-h-[44px] rounded-xl bg-[#172338] border border-white/10 flex items-center justify-center hover:bg-[#1E2E4A]"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="Down"
          onClick={() => applyMove('down')}
          className="min-h-[44px] rounded-xl bg-[#172338] border border-white/10 flex items-center justify-center hover:bg-[#1E2E4A]"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="Right"
          onClick={() => applyMove('right')}
          className="min-h-[44px] rounded-xl bg-[#172338] border border-white/10 flex items-center justify-center hover:bg-[#1E2E4A]"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Game2048;
