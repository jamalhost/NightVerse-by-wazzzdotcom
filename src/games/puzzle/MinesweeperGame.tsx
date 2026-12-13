import React, { useEffect, useState } from 'react';
import { Bomb, Flag } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';
import {
  createEmptyMinesweeperBoard,
  isMinesweeperWon,
  MINESWEEPER_LEVELS,
  populateMinesweeperBoard,
  revealMinesweeperCell,
  toggleMinesweeperFlag,
  type MinesweeperCell,
} from './minesweeperLogic';

export const MinesweeperGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  onScoreChange,
  onGameOver,
}) => {
  const [levelIdx, setLevelIdx] = useState(0);
  const cfg = MINESWEEPER_LEVELS[levelIdx];

  const [board, setBoard] = useState<MinesweeperCell[][]>(() =>
    createEmptyMinesweeperBoard(cfg.rows, cfg.cols)
  );
  const [populated, setPopulated] = useState(false);
  const [flagMode, setFlagMode] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    if (isPaused || !populated || ended) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [isPaused, populated, ended]);

  const switchLevel = (idx: number) => {
    audioEngine.play('tap');
    const nextCfg = MINESWEEPER_LEVELS[idx];
    setLevelIdx(idx);
    setBoard(createEmptyMinesweeperBoard(nextCfg.rows, nextCfg.cols));
    setPopulated(false);
    setSeconds(0);
    setEnded(false);
    onScoreChange(0);
  };

  const flagCount = board.flat().filter((c) => c.flagged).length;

  const handleCellTap = (r: number, c: number, forceFlag = false) => {
    if (isPaused || ended) return;

    if (flagMode || forceFlag) {
      if (!populated) return;
      audioEngine.play('tap', 1.2);
      setBoard((prev) => toggleMinesweeperFlag(prev, r, c));
      return;
    }

    let activeBoard = board;
    if (!populated) {
      activeBoard = populateMinesweeperBoard(cfg.rows, cfg.cols, cfg.mines, r, c);
      setPopulated(true);
    }

    const res = revealMinesweeperCell(activeBoard, r, c);
    setBoard(res.nextBoard);

    if (res.hitMine) {
      audioEngine.play('lose');
      audioEngine.vibrate(40);
      // Reveal all mines
      const shown = res.nextBoard.map((row) =>
        row.map((cell) => (cell.isMine ? { ...cell, revealed: true } : cell))
      );
      setBoard(shown);
      setEnded(true);
      const revealedSafe = shown.flat().filter((cell) => !cell.isMine && cell.revealed).length;
      const partialScore = revealedSafe * 5;
      onScoreChange(partialScore);
      onGameOver({ score: partialScore, won: false });
      return;
    }

    if (res.revealedCount > 0) {
      audioEngine.play('score', 1.05);
      audioEngine.vibrate(10);
      const revealedSafe = res.nextBoard.flat().filter((cell) => !cell.isMine && cell.revealed).length;
      const liveScore = revealedSafe * 8;
      onScoreChange(liveScore);

      if (isMinesweeperWon(res.nextBoard)) {
        setEnded(true);
        const finalScore = Math.max(120, cfg.rows * cfg.cols * 8 + cfg.mines * 15 - seconds * 2);
        onScoreChange(finalScore);
        onGameOver({ score: finalScore, won: true });
      }
    }
  };

  const numColor = (n: number) => {
    if (n === 1) return 'text-[#6EB4FF]';
    if (n === 2) return 'text-[#4ADE80]';
    if (n === 3) return 'text-[#A78BFA]';
    return 'text-amber-300';
  };

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-3.5">
      {/* Level Selector + Mode Toggle */}
      <div className="w-full flex items-center justify-between gap-2 flex-wrap">
        <div className="flex gap-1.5">
          {MINESWEEPER_LEVELS.map((lvl, i) => (
            <button
              key={lvl.level}
              type="button"
              onClick={() => switchLevel(i)}
              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-semibold transition-colors ${
                levelIdx === i
                  ? 'bg-[#6EB4FF] text-[#080D18]'
                  : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
              }`}
            >
              {lvl.label[language]}
            </button>
          ))}
        </div>
        <span className="text-xs text-[#8996A8] font-mono-num">
          {Math.max(0, cfg.mines - flagCount)} ⚑ · {seconds}s
        </span>
      </div>

      {/* Board */}
      <div
        className="w-full aspect-square rounded-2xl bg-[#111827] border border-white/10 p-2 grid gap-1"
        style={{ gridTemplateColumns: `repeat(${cfg.cols}, minmax(0, 1fr))` }}
      >
        {board.flat().map((cell) => (
          <button
            key={`${cell.r}-${cell.c}`}
            type="button"
            onClick={() => handleCellTap(cell.r, cell.c)}
            onContextMenu={(e) => {
              e.preventDefault();
              handleCellTap(cell.r, cell.c, true);
            }}
            aria-label={`Row ${cell.r + 1} Col ${cell.c + 1}`}
            className={`rounded-lg flex items-center justify-center font-mono-num text-xs sm:text-sm font-bold transition-colors ${
              cell.revealed
                ? cell.isMine
                  ? 'bg-rose-500/25 border border-rose-400/50 text-rose-300'
                  : 'bg-[#080D18] border border-white/[0.04]'
                : cell.flagged
                  ? 'bg-[#A78BFA]/20 border border-[#A78BFA]/50 text-[#A78BFA]'
                  : 'bg-[#172338] border border-white/[0.08] hover:border-[#6EB4FF]/40'
            }`}
          >
            {cell.revealed ? (
              cell.isMine ? (
                <Bomb className="w-3.5 h-3.5" />
              ) : cell.adjacent > 0 ? (
                <span className={numColor(cell.adjacent)}>{cell.adjacent}</span>
              ) : null
            ) : cell.flagged ? (
              <Flag className="w-3.5 h-3.5" />
            ) : null}
          </button>
        ))}
      </div>

      <div className="w-full flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            audioEngine.play('tap');
            setFlagMode((f) => !f);
          }}
          className={`flex-1 min-h-[44px] rounded-xl text-xs font-semibold border inline-flex items-center justify-center gap-2 transition-colors ${
            flagMode
              ? 'bg-[#A78BFA] text-[#080D18] border-[#A78BFA]'
              : 'bg-[#172338] text-[#F5F7FB] border-white/10'
          }`}
        >
          <Flag className="w-4 h-4" />
          {flagMode
            ? language === 'id'
              ? 'Mode Bendera: Aktif'
              : 'Flag Mode: On'
            : language === 'id'
              ? 'Mode Buka Kotak'
              : 'Reveal Mode'}
        </button>
      </div>
    </div>
  );
};

export default MinesweeperGame;
