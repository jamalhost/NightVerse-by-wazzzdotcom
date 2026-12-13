import React, { useEffect, useRef, useState } from 'react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';

const STAGE_TARGETS = [220, 340, 460, 580, 720, 900];

interface Platform {
  x: number;
  y: number;
  w: number;
  spring?: boolean;
}

export const VoidJumperGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  savedState,
  onSaveState,
  onScoreChange,
  onGameOver,
}) => {
  const initialUnlocked =
    typeof (savedState as { maxStage?: number })?.maxStage === 'number'
      ? Math.max(1, Math.min(STAGE_TARGETS.length, (savedState as { maxStage: number }).maxStage))
      : 1;

  const [maxUnlocked, setMaxUnlocked] = useState(initialUnlocked);
  const [stage, setStage] = useState(1);
  const [hud, setHud] = useState({ height: 0, target: STAGE_TARGETS[0] });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(isPaused);
  pausedRef.current = isPaused;
  const steerRef = useRef<-1 | 0 | 1>(0);
  const callbacksRef = useRef({ onScoreChange, onGameOver, onSaveState });
  callbacksRef.current = { onScoreChange, onGameOver, onSaveState };
  const maxUnlockedRef = useRef(maxUnlocked);
  maxUnlockedRef.current = maxUnlocked;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 380;
    const H = 440;
    const targetMeters = STAGE_TARGETS[stage - 1];

    let px = W / 2;
    let py = H - 64;
    let vx = 0;
    let vy = -380;
    let camY = 0;
    let highestMeters = 0;
    let ended = false;
    let graceTimer = 1.1;

    // Starting full-width safety floor + stepped platforms
    const platforms: Platform[] = [{ x: 0, y: H - 28, w: W }];
    for (let i = 1; i <= 10; i++) {
      platforms.push({
        x: 35 + ((i * 87) % (W - 140)),
        y: H - 28 - i * 54,
        w: Math.max(66, 94 - stage * 4),
        spring: i % 5 === 0,
      });
    }

    const keys = { left: false, right: false };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') keys.left = true;
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') keys.right = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') keys.left = false;
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') keys.right = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    let lastTs = performance.now();
    let rafId = 0;

    const loop = (now: number) => {
      rafId = requestAnimationFrame(loop);
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      if (!pausedRef.current && !ended) {
        if (graceTimer > 0) graceTimer = Math.max(0, graceTimer - dt);

        const moveDir =
          steerRef.current !== 0
            ? steerRef.current
            : keys.left && !keys.right
              ? -1
              : keys.right && !keys.left
                ? 1
                : 0;

        vx = moveDir * 245;
        px += vx * dt;
        if (px < -10) px = W + 10;
        if (px > W + 10) px = -10;

        const prevPy = py;
        vy += 760 * dt;
        py += vy * dt;

        // Bounce when falling onto platforms
        if (vy > 0) {
          for (const plat of platforms) {
            const withinX = px >= plat.x - 10 && px <= plat.x + plat.w + 10;
            const crossedTop = prevPy <= plat.y && py >= plat.y;
            if (withinX && crossedTop) {
              py = plat.y;
              vy = plat.spring ? -560 : -405;
              audioEngine.play(plat.spring ? 'chime' : 'bounce', plat.spring ? 1.3 : 1);
              break;
            }
          }
        }

        // Scroll camera upward
        if (py - camY < H * 0.42) {
          camY = py - H * 0.42;
        }

        const curMeters = Math.max(0, Math.round((H - 28 - py) / 6));
        if (curMeters > highestMeters) {
          highestMeters = curMeters;
          callbacksRef.current.onScoreChange(highestMeters + (stage - 1) * 150);
          setHud({ height: highestMeters, target: targetMeters });

          if (highestMeters >= targetMeters) {
            ended = true;
            const totalScore = highestMeters + stage * 120;
            const nextMax = Math.min(STAGE_TARGETS.length, Math.max(maxUnlockedRef.current, stage + 1));
            setMaxUnlocked(nextMax);
            callbacksRef.current.onSaveState?.({ maxStage: nextMax });
            callbacksRef.current.onScoreChange(totalScore);
            callbacksRef.current.onGameOver({ score: totalScore, won: true });
          }
        }

        // Recycle platforms below camera
        let minY = platforms.reduce((m, p) => Math.min(m, p.y), H);
        for (const plat of platforms) {
          if (plat.y - camY > H + 30) {
            minY -= 56 + Math.random() * 14;
            plat.y = minY;
            plat.w = Math.max(58, 92 - stage * 4);
            plat.x = 18 + Math.random() * (W - plat.w - 36);
            plat.spring = Math.random() < 0.18;
          }
        }

        // Fall below void
        if (py - camY > H + 28 && graceTimer <= 0) {
          ended = true;
          const totalScore = highestMeters + (stage - 1) * 100;
          callbacksRef.current.onGameOver({ score: totalScore, won: false });
        }
      }

      // Render Canvas
      ctx.fillStyle = '#091020';
      ctx.fillRect(0, 0, W, H);

      // Subtle altitude grid lines
      ctx.strokeStyle = 'rgba(110, 180, 255, 0.08)';
      ctx.lineWidth = 1;
      const offset = ((-camY % 60) + 60) % 60;
      for (let gy = offset; gy < H; gy += 60) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(W, gy);
        ctx.stroke();
      }

      for (const plat of platforms) {
        const sy = plat.y - camY;
        if (sy < -20 || sy > H + 20) continue;
        ctx.fillStyle = plat.spring ? '#A78BFA' : '#1E2E4A';
        ctx.strokeStyle = plat.spring ? '#F5F7FB' : '#6EB4FF';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(plat.x, sy, plat.w, 10, 5);
        ctx.fill();
        ctx.stroke();
      }

      // Player orb
      const spy = py - camY;
      ctx.fillStyle = 'rgba(110, 180, 255, 0.25)';
      ctx.beginPath();
      ctx.arc(px, spy - 12, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#6EB4FF';
      ctx.strokeStyle = '#F5F7FB';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px, spy - 12, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [stage]);

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-3">
      {/* Stage Selector */}
      <div className="w-full flex items-center justify-between gap-2 flex-wrap">
        <div className="flex gap-1 flex-wrap">
          {STAGE_TARGETS.map((_, idx) => {
            const stNum = idx + 1;
            const locked = stNum > maxUnlocked;
            return (
              <button
                key={stNum}
                type="button"
                disabled={locked}
                onClick={() => {
                  audioEngine.play('tap');
                  setStage(stNum);
                  setHud({ height: 0, target: STAGE_TARGETS[idx] });
                }}
                className={`min-h-[32px] px-2.5 rounded-lg text-xs font-semibold transition-colors ${
                  stage === stNum
                    ? 'bg-[#4ADE80] text-[#080D18]'
                    : locked
                      ? 'bg-[#111827] text-[#8996A8]/40 cursor-not-allowed'
                      : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
                }`}
              >
                L{stNum}
              </button>
            );
          })}
        </div>
        <span className="text-xs font-mono-num text-[#4ADE80]">
          {hud.height}m / {hud.target}m
        </span>
      </div>

      <canvas
        ref={canvasRef}
        width={380}
        height={440}
        data-testid="moon-leap-canvas"
        onPointerDown={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          steerRef.current = e.clientX - rect.left < rect.width / 2 ? -1 : 1;
        }}
        onPointerUp={() => (steerRef.current = 0)}
        onPointerLeave={() => (steerRef.current = 0)}
        className="w-full max-w-[380px] aspect-[380/440] rounded-2xl border border-white/10 touch-none bg-[#091020]"
      />

      <div className="flex items-center gap-3 w-full max-w-xs">
        <button
          type="button"
          onPointerDown={() => (steerRef.current = -1)}
          onPointerUp={() => (steerRef.current = 0)}
          onPointerLeave={() => (steerRef.current = 0)}
          className="flex-1 min-h-[48px] rounded-xl bg-[#172338] border border-white/10 text-sm font-semibold text-[#F5F7FB] active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          {language === 'id' ? 'Kiri' : 'Left'}
        </button>
        <button
          type="button"
          onPointerDown={() => (steerRef.current = 1)}
          onPointerUp={() => (steerRef.current = 0)}
          onPointerLeave={() => (steerRef.current = 0)}
          className="flex-1 min-h-[48px] rounded-xl bg-[#172338] border border-white/10 text-sm font-semibold text-[#F5F7FB] active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          {language === 'id' ? 'Kanan' : 'Right'}
        </button>
      </div>
    </div>
  );
};

export default VoidJumperGame;
