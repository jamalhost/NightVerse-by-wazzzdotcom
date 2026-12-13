import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';
import {
  buildLightsOutBoard,
  isLightsOutSolved,
  LIGHTSOUT_LEVELS,
  toggleLightsOut,
} from './lightsOutLogic';

export const LightsOutGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  savedState,
  onSaveState,
  onScoreChange,
  onGameOver,
}) => {
  const initialUnlocked =
    typeof (savedState as { maxLvl?: number })?.maxLvl === 'number'
      ? Math.max(1, Math.min(LIGHTSOUT_LEVELS.length, (savedState as { maxLvl: number }).maxLvl))
      : 1;

  const [maxUnlocked, setMaxUnlocked] = useState(initialUnlocked);
  const [levelIdx, setLevelIdx] = useState(0);
  const [grid, setGrid] = useState<boolean[][]>(() =>
    buildLightsOutBoard(LIGHTSOUT_LEVELS[0].size, LIGHTSOUT_LEVELS[0].seedTaps)
  );
  const [moves, setMoves] = useState(0);
  const [totalScore, setTotalScore] = useState(0);

  const lvl = LIGHTSOUT_LEVELS[levelIdx];

  const loadLevel = (idx: number) => {
    const def = LIGHTSOUT_LEVELS[idx];
    setLevelIdx(idx);
    setGrid(buildLightsOutBoard(def.size, def.seedTaps));
    setMoves(0);
  };

  const handleTileTap = (r: number, c: number) => {
    if (isPaused) return;
    audioEngine.play('tap', 1.1);
    audioEngine.vibrate(10);

    const nextGrid = toggleLightsOut(grid, r, c);
    const nextMoves = moves + 1;
    setGrid(nextGrid);
    setMoves(nextMoves);

    if (isLightsOutSolved(nextGrid)) {
      const efficiencyBonus = Math.max(20, 120 - Math.max(0, nextMoves - lvl.parMoves) * 12);
      const nextScore = totalScore + efficiencyBonus;
      setTotalScore(nextScore);
      onScoreChange(nextScore);
      audioEngine.play('chime');

      const nextMax = Math.min(LIGHTSOUT_LEVELS.length, Math.max(maxUnlocked, lvl.level + 1));
      if (nextMax > maxUnlocked) {
        setMaxUnlocked(nextMax);
        onSaveState?.({ maxLvl: nextMax });
      }

      setTimeout(() => {
        if (levelIdx >= LIGHTSOUT_LEVELS.length - 1) {
          onGameOver({ score: nextScore, won: true });
        } else {
          loadLevel(levelIdx + 1);
        }
      }, 360);
    }
  };

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-4">
      <div className="w-full flex items-center justify-between text-xs text-[#8996A8] font-mono-num">
        <span>
          {language === 'id' ? 'Level' : 'Level'} {lvl.level} / {LIGHTSOUT_LEVELS.length} · Par {lvl.parMoves}
        </span>
        <span className="text-[#A78BFA]">
          {moves} {language === 'id' ? 'langkah' : 'moves'} · {totalScore} pts
        </span>
      </div>

      {/* Level picker */}
      <div className="w-full flex gap-1.5 overflow-x-auto pb-0.5">
        {LIGHTSOUT_LEVELS.map((l, idx) => {
          const locked = l.level > maxUnlocked;
          return (
            <button
              key={l.level}
              type="button"
              disabled={locked}
              onClick={() => {
                audioEngine.play('tap');
                loadLevel(idx);
              }}
              className={`min-h-[32px] px-2.5 rounded-lg text-xs font-semibold shrink-0 transition-colors ${
                levelIdx === idx
                  ? 'bg-[#A78BFA] text-[#080D18]'
                  : locked
                    ? 'bg-[#111827] text-[#8996A8]/40 cursor-not-allowed'
                    : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
              }`}
            >
              L{l.level}
            </button>
          );
        })}
      </div>

      <div className="w-full aspect-square rounded-3xl bg-[#111827] border border-white/10 p-3 grid grid-cols-5 gap-2.5">
        {grid.map((row, r) =>
          row.map((lit, c) => (
            <button
              key={`${r}-${c}`}
              type="button"
              onClick={() => handleTileTap(r, c)}
              aria-label={`Light ${r + 1},${c + 1} ${lit ? 'on' : 'off'}`}
              className={`rounded-2xl border transition-all duration-150 ${
                lit
                  ? 'bg-[#6EB4FF] border-[#F5F7FB]/50 shadow-[0_0_16px_rgba(110,180,255,0.35)]'
                  : 'bg-[#172338] border-white/[0.06] hover:border-white/20'
              }`}
            />
          ))
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          audioEngine.play('tap');
          loadLevel(levelIdx);
        }}
        className="min-h-[42px] px-4 rounded-xl bg-[#172338] border border-white/10 text-xs font-semibold text-[#F5F7FB] hover:bg-[#1E2E4A] inline-flex items-center gap-2"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        {language === 'id' ? 'Ulangi Level Ini' : 'Reset This Level'}
      </button>
    </div>
  );
};

export default LightsOutGame;
