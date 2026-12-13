import React, { useMemo, useState } from 'react';
import { CheckCircle2, Pencil, RotateCcw, X } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';
import { getNonogramClues, isNonogramSolved, NONOGRAM_LEVELS } from './nonogramLogic';

export const NonogramGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  savedState,
  onSaveState,
  onScoreChange,
  onGameOver,
}) => {
  const initialSolved = Array.isArray((savedState as { solvedIds?: string[] })?.solvedIds)
    ? (savedState as { solvedIds: string[] }).solvedIds
    : [];

  const [solvedIds, setSolvedIds] = useState<string[]>(initialSolved);
  const [levelIdx, setLevelIdx] = useState(0);
  const level = NONOGRAM_LEVELS[levelIdx];

  const [grid, setGrid] = useState<number[][]>(() =>
    Array.from({ length: level.size }, () => Array(level.size).fill(0))
  );
  const [markMode, setMarkMode] = useState<'fill' | 'cross'>('fill');
  const [mistakes, setMistakes] = useState(0);

  const clues = useMemo(() => getNonogramClues(level.solution), [level]);

  const selectLevel = (idx: number) => {
    audioEngine.play('tap');
    const nextLvl = NONOGRAM_LEVELS[idx];
    setLevelIdx(idx);
    setGrid(Array.from({ length: nextLvl.size }, () => Array(nextLvl.size).fill(0)));
    setMistakes(0);
    onScoreChange(0);
  };

  const handleCellTap = (r: number, c: number, forceCross = false) => {
    if (isPaused) return;
    audioEngine.unlockFromGesture();

    const mode = forceCross ? 'cross' : markMode;
    const nextGrid = grid.map((row) => [...row]);
    const currentVal = nextGrid[r][c];

    if (mode === 'cross') {
      nextGrid[r][c] = currentVal === 2 ? 0 : 2;
      audioEngine.play('tap', 0.9);
      setGrid(nextGrid);
      return;
    }

    // Fill toggle: 0 -> 1, 1 -> 0, 2 -> 1
    const nextVal = currentVal === 1 ? 0 : 1;
    nextGrid[r][c] = nextVal;
    if (nextVal === 1 && level.solution[r][c] === 0) {
      setMistakes((m) => m + 1);
      audioEngine.play('lose');
    } else {
      audioEngine.play('tap', 1.15);
    }

    setGrid(nextGrid);

    const correctFilled = nextGrid
      .flatMap((row, ri) => row.map((v, ci) => (v === 1 && level.solution[ri][ci] === 1 ? 1 : 0)))
      .reduce<number>((a, b) => a + b, 0);
    onScoreChange(correctFilled * 15);

    if (isNonogramSolved(nextGrid, level.solution)) {
      const finalScore = Math.max(80, level.size * level.size * 10 - mistakes * 15);
      const nextSolved = solvedIds.includes(level.id) ? solvedIds : [...solvedIds, level.id];
      setSolvedIds(nextSolved);
      onSaveState?.({ solvedIds: nextSolved });
      onScoreChange(finalScore);
      onGameOver({ score: finalScore, won: true });
    }
  };

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-3.5">
      {/* Level Picker */}
      <div className="w-full flex flex-wrap gap-1.5">
        {NONOGRAM_LEVELS.map((lvl, idx) => {
          const active = idx === levelIdx;
          const solved = solvedIds.includes(lvl.id);
          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => selectLevel(idx)}
              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors ${
                active
                  ? 'bg-[#6EB4FF] text-[#080D18]'
                  : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
              }`}
            >
              <span>L{lvl.level}</span>
              {solved && (
                <CheckCircle2
                  className={`w-3 h-3 ${active ? 'text-[#080D18]' : 'text-[#4ADE80]'}`}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="w-full flex items-center justify-between text-xs text-[#8996A8]">
        <span className="font-semibold text-[#F5F7FB]">{level.title[language]}</span>
        <span className="font-mono-num">
          {level.size}×{level.size} · {language === 'id' ? 'Salah' : 'Mistakes'}: {mistakes}
        </span>
      </div>

      {/* Nonogram Clues + Grid */}
      <div className="w-full rounded-2xl bg-[#111827] border border-white/10 p-3">
        <div
          className="grid gap-1 items-end"
          style={{
            gridTemplateColumns: `minmax(54px, auto) repeat(${level.size}, minmax(0, 1fr))`,
          }}
        >
          <div />
          {clues.cols.map((colClue, c) => (
            <div
              key={`col-${c}`}
              className="flex flex-col items-center justify-end pb-1 text-[11px] font-mono-num text-[#6EB4FF] leading-tight"
            >
              {colClue.map((num, idx) => (
                <span key={idx}>{num}</span>
              ))}
            </div>
          ))}

          {grid.map((row, r) => (
            <React.Fragment key={`row-${r}`}>
              <div className="flex items-center justify-end gap-1.5 pr-2 text-[11px] font-mono-num text-[#A78BFA] self-center">
                {clues.rows[r].map((num, idx) => (
                  <span key={idx}>{num}</span>
                ))}
              </div>
              {row.map((cell, c) => (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => handleCellTap(r, c)}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    handleCellTap(r, c, true);
                  }}
                  aria-label={`Cell ${r + 1},${c + 1} ${cell === 1 ? 'filled' : cell === 2 ? 'crossed' : 'empty'}`}
                  className={`aspect-square rounded-lg border flex items-center justify-center transition-colors ${
                    cell === 1
                      ? 'bg-[#6EB4FF] border-[#6EB4FF] text-[#080D18]'
                      : cell === 2
                        ? 'bg-[#080D18] border-white/10 text-[#8996A8]'
                        : 'bg-[#172338] border-white/[0.08] hover:border-[#6EB4FF]/50'
                  }`}
                >
                  {cell === 2 && <X className="w-3.5 h-3.5" />}
                </button>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Tool Controls */}
      <div className="w-full flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            audioEngine.play('tap');
            setMarkMode('fill');
          }}
          className={`flex-1 min-h-[44px] rounded-xl text-xs font-semibold border inline-flex items-center justify-center gap-1.5 ${
            markMode === 'fill'
              ? 'bg-[#6EB4FF] text-[#080D18] border-[#6EB4FF]'
              : 'bg-[#172338] text-[#F5F7FB] border-white/10'
          }`}
        >
          <Pencil className="w-4 h-4" />
          {language === 'id' ? 'Isi Kotak' : 'Fill Cell'}
        </button>
        <button
          type="button"
          onClick={() => {
            audioEngine.play('tap');
            setMarkMode('cross');
          }}
          className={`flex-1 min-h-[44px] rounded-xl text-xs font-semibold border inline-flex items-center justify-center gap-1.5 ${
            markMode === 'cross'
              ? 'bg-[#A78BFA] text-[#080D18] border-[#A78BFA]'
              : 'bg-[#172338] text-[#F5F7FB] border-white/10'
          }`}
        >
          <X className="w-4 h-4" />
          {language === 'id' ? 'Tandai X' : 'Mark X'}
        </button>
        <button
          type="button"
          onClick={() => selectLevel(levelIdx)}
          aria-label="Reset Nonogram"
          className="min-w-[44px] min-h-[44px] rounded-xl bg-[#172338] border border-white/10 text-[#8996A8] hover:text-[#F5F7FB] flex items-center justify-center"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default NonogramGame;
