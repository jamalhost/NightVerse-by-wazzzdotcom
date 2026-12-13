import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';

const GRID_SIZE = 16;

type Point = { x: number; y: number };

function randomFood(snake: Point[]): Point {
  const occupied = new Set(snake.map((s) => `${s.x},${s.y}`));
  const free: Point[] = [];
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (!occupied.has(`${x},${y}`)) free.push({ x, y });
    }
  }
  return free[Math.floor(Math.random() * free.length)] ?? { x: 0, y: 0 };
}

export const SnakeGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  onScoreChange,
  onGameOver,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const pausedRef = useRef(isPaused);
  pausedRef.current = isPaused;

  const stateRef = useRef({
    snake: [
      { x: 6, y: 8 },
      { x: 5, y: 8 },
      { x: 4, y: 8 },
    ],
    dir: { x: 1, y: 0 },
    nextDir: { x: 1, y: 0 },
    food: { x: 12, y: 8 },
    bonusFood: null as Point | null,
    score: 0,
    ended: false,
  });

  const [displayScore, setDisplayScore] = useState(0);

  const setDirection = useCallback((nx: number, ny: number) => {
    const cur = stateRef.current.dir;
    if (cur.x + nx === 0 && cur.y + ny === 0) return;
    stateRef.current.nextDir = { x: nx, y: ny };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (pausedRef.current || stateRef.current.ended) return;
      if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') {
        e.preventDefault();
        setDirection(0, -1);
      } else if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') {
        e.preventDefault();
        setDirection(0, 1);
      } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setDirection(-1, 0);
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        e.preventDefault();
        setDirection(1, 0);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setDirection]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTick = performance.now();
    let acc = 0;

    const draw = () => {
      const w = canvas.width;
      const cell = w / GRID_SIZE;
      const st = stateRef.current;

      ctx.fillStyle = '#0D1526';
      ctx.fillRect(0, 0, w, w);

      // Subtle grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.04)';
      ctx.lineWidth = 1;
      for (let i = 1; i < GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cell, 0);
        ctx.lineTo(i * cell, w);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * cell);
        ctx.lineTo(w, i * cell);
        ctx.stroke();
      }

      // Food
      ctx.fillStyle = '#6EB4FF';
      ctx.beginPath();
      ctx.arc((st.food.x + 0.5) * cell, (st.food.y + 0.5) * cell, cell * 0.34, 0, Math.PI * 2);
      ctx.fill();

      if (st.bonusFood) {
        ctx.fillStyle = '#A78BFA';
        ctx.beginPath();
        ctx.arc(
          (st.bonusFood.x + 0.5) * cell,
          (st.bonusFood.y + 0.5) * cell,
          cell * 0.38,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      // Snake
      st.snake.forEach((seg, idx) => {
        ctx.fillStyle = idx === 0 ? '#F5F7FB' : idx % 2 === 0 ? '#6EB4FF' : '#4C93E6';
        const pad = 2;
        ctx.beginPath();
        ctx.roundRect(
          seg.x * cell + pad,
          seg.y * cell + pad,
          cell - pad * 2,
          cell - pad * 2,
          6
        );
        ctx.fill();
      });
    };

    const step = (now: number) => {
      const dt = Math.min(now - lastTick, 100);
      lastTick = now;
      const st = stateRef.current;

      if (!pausedRef.current && !st.ended) {
        const speedMs = Math.max(85, 175 - Math.floor(st.score / 20) * 6);
        acc += dt;
        if (acc >= speedMs) {
          acc -= speedMs;
          st.dir = st.nextDir;
          const head = st.snake[0];
          const nx = head.x + st.dir.x;
          const ny = head.y + st.dir.y;

          const hitWall = nx < 0 || nx >= GRID_SIZE || ny < 0 || ny >= GRID_SIZE;
          const hitSelf = st.snake.some((seg) => seg.x === nx && seg.y === ny);

          if (hitWall || hitSelf) {
            st.ended = true;
            onGameOver({ score: st.score, won: st.score >= 50 });
          } else {
            const newHead = { x: nx, y: ny };
            st.snake.unshift(newHead);

            if (nx === st.food.x && ny === st.food.y) {
              st.score += 10;
              setDisplayScore(st.score);
              onScoreChange(st.score);
              audioEngine.play('score');
              audioEngine.vibrate(12);
              st.food = randomFood(st.snake);
              if (!st.bonusFood && st.score % 50 === 0) {
                st.bonusFood = randomFood([...st.snake, st.food]);
              }
            } else if (st.bonusFood && nx === st.bonusFood.x && ny === st.bonusFood.y) {
              st.score += 25;
              setDisplayScore(st.score);
              onScoreChange(st.score);
              audioEngine.play('chime');
              audioEngine.vibrate([15, 20, 15]);
              st.bonusFood = null;
            } else {
              st.snake.pop();
            }
          }
        }
      }

      draw();
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onGameOver, onScoreChange]);

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-4">
      <div className="w-full flex items-center justify-between text-xs text-[#8996A8] px-1">
        <span>{language === 'id' ? 'Kecepatan meningkat otomatis' : 'Speed scales with score'}</span>
        <span className="font-mono-num text-[#6EB4FF]">{displayScore} pts</span>
      </div>

      <canvas
        ref={canvasRef}
        data-testid="snake-canvas"
        width={352}
        height={352}
        onTouchStart={(e) => {
          const touch = e.touches[0];
          touchStartRef.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={(e) => {
          if (!touchStartRef.current) return;
          const touch = e.changedTouches[0];
          const dx = touch.clientX - touchStartRef.current.x;
          const dy = touch.clientY - touchStartRef.current.y;
          if (Math.abs(dx) < 18 && Math.abs(dy) < 18) return;
          if (Math.abs(dx) > Math.abs(dy)) setDirection(dx > 0 ? 1 : -1, 0);
          else setDirection(0, dy > 0 ? 1 : -1);
          touchStartRef.current = null;
        }}
        className="w-full max-w-[352px] aspect-square rounded-2xl border border-white/10 touch-none bg-[#0D1526]"
      />

      {/* Mobile Touch D-Pad */}
      <div className="grid grid-cols-3 gap-2 w-44">
        <div />
        <button
          type="button"
          aria-label="Up"
          onClick={() => setDirection(0, -1)}
          className="min-h-[48px] rounded-xl bg-[#172338] border border-white/10 flex items-center justify-center active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
        <div />
        <button
          type="button"
          aria-label="Left"
          onClick={() => setDirection(-1, 0)}
          className="min-h-[48px] rounded-xl bg-[#172338] border border-white/10 flex items-center justify-center active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="Down"
          onClick={() => setDirection(0, 1)}
          className="min-h-[48px] rounded-xl bg-[#172338] border border-white/10 flex items-center justify-center active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="Right"
          onClick={() => setDirection(1, 0)}
          className="min-h-[48px] rounded-xl bg-[#172338] border border-white/10 flex items-center justify-center active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default SnakeGame;
