import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';
import { generateMaze, type MazeData } from './mazeLogic';

const MAZE_SIZES = [7, 9, 11, 13, 15, 17, 17, 19, 19, 21];

export const MazeEscapeGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  savedState,
  onSaveState,
  onScoreChange,
  onGameOver,
}) => {
  const initialUnlocked =
    typeof (savedState as { maxStage?: number })?.maxStage === 'number'
      ? Math.max(1, Math.min(MAZE_SIZES.length, (savedState as { maxStage: number }).maxStage))
      : 1;

  const [maxUnlocked, setMaxUnlocked] = useState(initialUnlocked);
  const [stage, setStage] = useState(1);
  const [maze, setMaze] = useState<MazeData>(() => generateMaze(MAZE_SIZES[0], MAZE_SIZES[0]));
  const [player, setPlayer] = useState({ r: 0, c: 0 });
  const [collected, setCollected] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const touchRef = useRef<{ x: number; y: number } | null>(null);

  const selectStage = (nextStage: number) => {
    if (nextStage > maxUnlocked) return;
    audioEngine.play('tap');
    const dim = MAZE_SIZES[nextStage - 1];
    setStage(nextStage);
    setMaze(generateMaze(dim, dim));
    setPlayer({ r: 0, c: 0 });
    setCollected([]);
  };

  const movePlayer = useCallback(
    (dr: number, dc: number) => {
      if (isPaused) return;
      const cell = maze.grid[player.r][player.c];
      if (dr === -1 && cell.top) return;
      if (dr === 1 && cell.bottom) return;
      if (dc === -1 && cell.left) return;
      if (dc === 1 && cell.right) return;

      const nr = player.r + dr;
      const nc = player.c + dc;
      if (nr < 0 || nr >= maze.rows || nc < 0 || nc >= maze.cols) return;

      audioEngine.play('tap', 1.1);
      setPlayer({ r: nr, c: nc });

      const key = `${nr},${nc}`;
      let nextScore = score;
      if (
        maze.lanterns.some((l) => l.r === nr && l.c === nc) &&
        !collected.includes(key)
      ) {
        setCollected((prev) => [...prev, key]);
        nextScore += 25;
        setScore(nextScore);
        onScoreChange(nextScore);
        audioEngine.play('chime');
        audioEngine.vibrate(12);
      }

      if (nr === maze.exit.r && nc === maze.exit.c) {
        const stageBonus = 50 + stage * 25;
        const total = nextScore + stageBonus;
        setScore(total);
        onScoreChange(total);
        audioEngine.play('score');

        const nextUnlocked = Math.min(MAZE_SIZES.length, Math.max(maxUnlocked, stage + 1));
        if (nextUnlocked > maxUnlocked) {
          setMaxUnlocked(nextUnlocked);
          onSaveState?.({ maxStage: nextUnlocked });
        }

        if (stage >= MAZE_SIZES.length) {
          onGameOver({ score: total, won: true });
        } else {
          const nextStage = stage + 1;
          const dim = MAZE_SIZES[nextStage - 1];
          setStage(nextStage);
          setMaze(generateMaze(dim, dim));
          setPlayer({ r: 0, c: 0 });
          setCollected([]);
        }
      }
    },
    [isPaused, maze, player, score, collected, stage, maxUnlocked, onSaveState, onScoreChange, onGameOver]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') {
        e.preventDefault();
        movePlayer(-1, 0);
      } else if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') {
        e.preventDefault();
        movePlayer(1, 0);
      } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        e.preventDefault();
        movePlayer(0, -1);
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        e.preventDefault();
        movePlayer(0, 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [movePlayer]);

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-3.5">
      <div className="w-full flex items-center justify-between gap-2 text-xs text-[#8996A8] font-mono-num">
        <div className="flex items-center gap-1 flex-wrap">
          {MAZE_SIZES.map((dim, idx) => {
            const st = idx + 1;
            const locked = st > maxUnlocked;
            return (
              <button
                key={st}
                type="button"
                disabled={locked}
                onClick={() => selectStage(st)}
                className={`min-h-[30px] px-2 rounded-lg text-[11px] font-semibold transition-colors ${
                  stage === st
                    ? 'bg-[#6EB4FF] text-[#080D18]'
                    : locked
                      ? 'bg-[#111827] text-[#8996A8]/40 cursor-not-allowed'
                      : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
                }`}
              >
                L{st} ({dim}×{dim})
              </button>
            );
          })}
        </div>
        <span className="text-[#6EB4FF] shrink-0">{score} pts</span>
      </div>

      <div
        onTouchStart={(e) => {
          touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          if (!touchRef.current) return;
          const dx = e.changedTouches[0].clientX - touchRef.current.x;
          const dy = e.changedTouches[0].clientY - touchRef.current.y;
          touchRef.current = null;
          if (Math.abs(dx) < 18 && Math.abs(dy) < 18) return;
          if (Math.abs(dx) > Math.abs(dy)) movePlayer(0, dx > 0 ? 1 : -1);
          else movePlayer(dy > 0 ? 1 : -1, 0);
        }}
        className="w-full aspect-square rounded-2xl bg-[#0D1526] border border-white/10 p-2.5 touch-none"
      >
        <svg viewBox={`0 0 ${maze.cols * 20} ${maze.rows * 20}`} className="w-full h-full">
          {/* Exit tile */}
          <rect
            x={maze.exit.c * 20 + 3}
            y={maze.exit.r * 20 + 3}
            width={14}
            height={14}
            rx={4}
            fill="#4ADE80"
            fillOpacity="0.35"
            stroke="#4ADE80"
            strokeWidth="1.5"
          />

          {/* Bonus Lanterns */}
          {maze.lanterns.map((l) => {
            if (collected.includes(`${l.r},${l.c}`)) return null;
            return (
              <circle
                key={`${l.r}-${l.c}`}
                cx={l.c * 20 + 10}
                cy={l.r * 20 + 10}
                r={4}
                fill="#A78BFA"
              />
            );
          })}

          {/* Maze walls */}
          {maze.grid.map((row, r) =>
            row.map((cell, c) => {
              const x = c * 20;
              const y = r * 20;
              return (
                <g key={`${r}-${c}`} stroke="#6EB4FF" strokeOpacity="0.45" strokeWidth="2">
                  {cell.top && <line x1={x} y1={y} x2={x + 20} y2={y} />}
                  {cell.right && <line x1={x + 20} y1={y} x2={x + 20} y2={y + 20} />}
                  {cell.bottom && <line x1={x} y1={y + 20} x2={x + 20} y2={y + 20} />}
                  {cell.left && <line x1={x} y1={y} x2={x} y2={y + 20} />}
                </g>
              );
            })
          )}

          {/* Player */}
          <circle
            cx={player.c * 20 + 10}
            cy={player.r * 20 + 10}
            r={6}
            fill="#6EB4FF"
            stroke="#F5F7FB"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2 w-44">
        <div />
        <button
          type="button"
          aria-label="Up"
          onClick={() => movePlayer(-1, 0)}
          className="min-h-[44px] rounded-xl bg-[#172338] border border-white/10 flex items-center justify-center active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
        <div />
        <button
          type="button"
          aria-label="Left"
          onClick={() => movePlayer(0, -1)}
          className="min-h-[44px] rounded-xl bg-[#172338] border border-white/10 flex items-center justify-center active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="Down"
          onClick={() => movePlayer(1, 0)}
          className="min-h-[44px] rounded-xl bg-[#172338] border border-white/10 flex items-center justify-center active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="Right"
          onClick={() => movePlayer(0, 1)}
          className="min-h-[44px] rounded-xl bg-[#172338] border border-white/10 flex items-center justify-center active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
      <p className="text-[11px] text-[#8996A8]">
        {language === 'id' ? `Tahap ${stage} dari ${MAZE_SIZES.length}` : `Stage ${stage} of ${MAZE_SIZES.length}`}
      </p>
    </div>
  );
};

export default MazeEscapeGame;
