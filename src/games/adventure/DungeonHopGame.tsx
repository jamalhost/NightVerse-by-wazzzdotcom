import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, KeyRound } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';
import {
  DUNGEON_LEVELS,
  initDungeonState,
  predictSentinelNext,
  stepDungeon,
  type DungeonRuntimeState,
} from './dungeonLogic';

export const DungeonHopGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  savedState,
  onSaveState,
  onScoreChange,
  onGameOver,
}) => {
  const initialUnlocked =
    typeof (savedState as { maxFloor?: number })?.maxFloor === 'number'
      ? Math.max(1, Math.min(DUNGEON_LEVELS.length, (savedState as { maxFloor: number }).maxFloor))
      : 1;

  const [maxUnlocked, setMaxUnlocked] = useState(initialUnlocked);
  const [floorIdx, setFloorIdx] = useState(0);
  const [state, setState] = useState<DungeonRuntimeState>(() => initDungeonState(0, 0));
  const touchRef = useRef<{ x: number; y: number } | null>(null);

  const loadFloor = (idx: number, carryScore = 0) => {
    setFloorIdx(idx);
    setState(initDungeonState(idx, carryScore));
  };

  const handleMove = useCallback(
    (dr: number, dc: number) => {
      if (isPaused || state.status !== 'playing') return;
      const { nextState, event } = stepDungeon(state, dr, dc);
      if (event === 'blocked') {
        audioEngine.play('tap', 0.7);
        return;
      }

      setState(nextState);
      onScoreChange(nextState.score);

      if (event === 'key' || event === 'shard') {
        audioEngine.play('chime');
        audioEngine.vibrate(15);
      } else if (event === 'move') {
        audioEngine.play('tap', 1.1);
      } else if (event === 'caught') {
        audioEngine.play('lose');
        audioEngine.vibrate(35);
        onGameOver({ score: floorIdx + (nextState.hasKey ? 1 : 0), won: false });
      } else if (event === 'won') {
        audioEngine.play('score');
        audioEngine.vibrate([20, 30, 20]);
        const nextMax = Math.min(DUNGEON_LEVELS.length, Math.max(maxUnlocked, floorIdx + 2));
        if (nextMax > maxUnlocked) {
          setMaxUnlocked(nextMax);
          onSaveState?.({ maxFloor: nextMax });
        }

        if (floorIdx >= DUNGEON_LEVELS.length - 1) {
          onGameOver({ score: DUNGEON_LEVELS.length, won: true });
        } else {
          setTimeout(() => {
            loadFloor(floorIdx + 1, nextState.score);
          }, 380);
        }
      }
    },
    [isPaused, state, floorIdx, maxUnlocked, onSaveState, onScoreChange, onGameOver]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') {
        e.preventDefault();
        handleMove(-1, 0);
      } else if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleMove(1, 0);
      } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        e.preventDefault();
        handleMove(0, -1);
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        e.preventDefault();
        handleMove(0, 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleMove]);

  const floorDef = DUNGEON_LEVELS[floorIdx];

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-3.5">
      <div className="w-full flex items-center justify-between gap-2 text-xs text-[#8996A8]">
        <span className="font-medium text-[#F5F7FB] truncate">{floorDef.title[language]}</span>
        <span className="font-mono-num shrink-0 flex items-center gap-1.5">
          <KeyRound className={`w-3.5 h-3.5 ${state.hasKey ? 'text-amber-300' : 'text-[#8996A8]'}`} />
          <span className="text-[#6EB4FF]">{state.score} pts</span>
        </span>
      </div>

      {/* Floor Selector */}
      <div className="w-full flex gap-1.5">
        {DUNGEON_LEVELS.map((f, idx) => {
          const locked = f.level > maxUnlocked;
          return (
            <button
              key={f.level}
              type="button"
              disabled={locked}
              onClick={() => {
                audioEngine.play('tap');
                loadFloor(idx, 0);
              }}
              className={`flex-1 min-h-[32px] rounded-lg text-xs font-semibold transition-colors ${
                floorIdx === idx
                  ? 'bg-[#A78BFA] text-[#080D18]'
                  : locked
                    ? 'bg-[#111827] text-[#8996A8]/40 cursor-not-allowed'
                    : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
              }`}
            >
              F{f.level}
            </button>
          );
        })}
      </div>

      {/* Tactical Grid */}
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
          if (Math.abs(dx) > Math.abs(dy)) handleMove(0, dx > 0 ? 1 : -1);
          else handleMove(dy > 0 ? 1 : -1, 0);
        }}
        className="w-full aspect-square rounded-2xl bg-[#0D1526] border border-white/10 p-2 grid gap-1 touch-none"
        style={{ gridTemplateColumns: `repeat(${state.cols}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: state.rows }).map((_, r) =>
          Array.from({ length: state.cols }).map((__, c) => {
            const isWall = state.wallSet.has(`${r},${c}`);
            const isPlayer = state.player.r === r && state.player.c === c;
            const isKey = !state.hasKey && state.keyPos.r === r && state.keyPos.c === c;
            const isExit = state.exit.r === r && state.exit.c === c;
            const isShard = state.shardsLeft.some((s) => s.r === r && s.c === c);
            const sentinel = state.sentinels.find((s) => s.r === r && s.c === c);
            const nextArrow = sentinel
              ? predictSentinelNext(
                  sentinel,
                  state.player,
                  state.rows,
                  state.cols,
                  state.wallSet,
                  state.steps + 1
                )
              : null;

            return (
              <div
                key={`${r}-${c}`}
                className={`rounded-lg flex items-center justify-center relative text-xs font-bold ${
                  isWall
                    ? 'bg-[#1E2E4A] border border-white/10'
                    : isExit
                      ? state.hasKey
                        ? 'bg-[#4ADE80]/30 border border-[#4ADE80]'
                        : 'bg-[#172338] border border-[#4ADE80]/30'
                      : 'bg-[#111827] border border-white/[0.04]'
                }`}
              >
                {isShard && <span className="w-2.5 h-2.5 rotate-45 bg-[#6EB4FF] block" />}
                {isKey && <KeyRound className="w-4 h-4 text-amber-300" />}
                {isExit && !isPlayer && (
                  <span className={`text-[10px] ${state.hasKey ? 'text-[#4ADE80]' : 'text-[#8996A8]'}`}>
                    {state.hasKey ? 'EXIT' : 'LOCK'}
                  </span>
                )}
                {sentinel && (
                  <div className="flex flex-col items-center leading-none">
                    <span
                      className={`w-4 h-4 rounded-full block border ${
                        sentinel.kind === 'hunter'
                          ? 'bg-rose-500 border-rose-200'
                          : 'bg-[#A78BFA] border-white/60'
                      }`}
                    />
                    {nextArrow && (
                      <span className="text-[9px] text-rose-200 leading-none">
                        {nextArrow.r < sentinel.r
                          ? '↑'
                          : nextArrow.r > sentinel.r
                            ? '↓'
                            : nextArrow.c < sentinel.c
                              ? '←'
                              : nextArrow.c > sentinel.c
                                ? '→'
                                : '·'}
                      </span>
                    )}
                  </div>
                )}
                {isPlayer && (
                  <span className="w-4 h-4 rounded-full bg-[#6EB4FF] border-2 border-[#F5F7FB] block z-10" />
                )}
              </div>
            );
          })
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 w-44">
        <div />
        <button
          type="button"
          aria-label="Up"
          onClick={() => handleMove(-1, 0)}
          className="min-h-[44px] rounded-xl bg-[#172338] border border-white/10 flex items-center justify-center active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
        <div />
        <button
          type="button"
          aria-label="Left"
          onClick={() => handleMove(0, -1)}
          className="min-h-[44px] rounded-xl bg-[#172338] border border-white/10 flex items-center justify-center active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="Down"
          onClick={() => handleMove(1, 0)}
          className="min-h-[44px] rounded-xl bg-[#172338] border border-white/10 flex items-center justify-center active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="Right"
          onClick={() => handleMove(0, 1)}
          className="min-h-[44px] rounded-xl bg-[#172338] border border-white/10 flex items-center justify-center active:bg-[#6EB4FF] active:text-[#080D18]"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default DungeonHopGame;
