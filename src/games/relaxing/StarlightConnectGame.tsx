import React, { useState } from 'react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';

interface Constellation {
  id: string;
  name: { id: string; en: string };
  points: Array<{ x: number; y: number }>;
}

const CONSTELLATIONS: Constellation[] = [
  {
    id: 'lyra',
    name: { id: 'Rasi Lyra', en: 'Midnight Lyra' },
    points: [
      { x: 65, y: 65 },
      { x: 135, y: 55 },
      { x: 185, y: 115 },
      { x: 120, y: 175 },
      { x: 235, y: 195 },
      { x: 255, y: 125 },
    ],
  },
  {
    id: 'crown',
    name: { id: 'Mahkota Utara', en: 'Northern Crown' },
    points: [
      { x: 50, y: 120 },
      { x: 85, y: 165 },
      { x: 140, y: 190 },
      { x: 205, y: 175 },
      { x: 250, y: 130 },
      { x: 230, y: 75 },
    ],
  },
  {
    id: 'swan',
    name: { id: 'Angsa Malam', en: 'Nocturnal Swan' },
    points: [
      { x: 60, y: 190 },
      { x: 115, y: 145 },
      { x: 160, y: 110 },
      { x: 225, y: 70 },
      { x: 260, y: 135 },
      { x: 155, y: 50 },
    ],
  },
  {
    id: 'orion',
    name: { id: 'Orion Tengah Malam', en: 'Midnight Orion' },
    points: [
      { x: 80, y: 50 },
      { x: 215, y: 55 },
      { x: 175, y: 125 },
      { x: 145, y: 130 },
      { x: 115, y: 135 },
      { x: 85, y: 210 },
      { x: 225, y: 205 },
    ],
  },
  {
    id: 'dragon',
    name: { id: 'Naga Langit', en: 'Sky Dragon' },
    points: [
      { x: 55, y: 195 },
      { x: 95, y: 140 },
      { x: 75, y: 80 },
      { x: 145, y: 55 },
      { x: 215, y: 85 },
      { x: 185, y: 150 },
      { x: 255, y: 190 },
    ],
  },
  {
    id: 'cassiopeia',
    name: { id: 'Cassiopeia', en: 'Cassiopeia' },
    points: [
      { x: 45, y: 95 },
      { x: 98, y: 170 },
      { x: 155, y: 105 },
      { x: 212, y: 175 },
      { x: 265, y: 80 },
    ],
  },
  {
    id: 'serpentis',
    name: { id: 'Ular Langit', en: 'Night Serpentis' },
    points: [
      { x: 48, y: 180 },
      { x: 95, y: 145 },
      { x: 80, y: 95 },
      { x: 140, y: 70 },
      { x: 195, y: 115 },
      { x: 255, y: 70 },
      { x: 270, y: 140 },
    ],
  },
  {
    id: 'phoenix',
    name: { id: 'Feniks Malam', en: 'Astral Phoenix' },
    points: [
      { x: 160, y: 40 },
      { x: 120, y: 90 },
      { x: 55, y: 75 },
      { x: 105, y: 145 },
      { x: 160, y: 205 },
      { x: 215, y: 145 },
      { x: 265, y: 75 },
      { x: 200, y: 90 },
    ],
  },
];

const CHIME_SCALE = [1, 1.125, 1.25, 1.5, 1.667, 2, 2.25];

export const StarlightConnectGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  savedState,
  onSaveState,
  onScoreChange,
  onGameOver,
}) => {
  const initialUnlocked =
    typeof (savedState as { maxIdx?: number })?.maxIdx === 'number'
      ? Math.max(0, Math.min(CONSTELLATIONS.length - 1, (savedState as { maxIdx: number }).maxIdx))
      : 0;

  const [maxUnlockedIdx, setMaxUnlockedIdx] = useState(initialUnlocked);
  const [patternIdx, setPatternIdx] = useState(0);
  const [connectedCount, setConnectedCount] = useState(1);
  const [starsEarned, setStarsEarned] = useState(0);

  const pattern = CONSTELLATIONS[patternIdx];

  const selectPattern = (idx: number) => {
    if (idx > maxUnlockedIdx) return;
    audioEngine.play('tap');
    setPatternIdx(idx);
    setConnectedCount(1);
  };

  const handleStarTap = (idx: number) => {
    if (isPaused) return;
    if (idx !== connectedCount) return;

    audioEngine.play('chime', CHIME_SCALE[idx % CHIME_SCALE.length]);
    audioEngine.vibrate(8);

    const nextCount = connectedCount + 1;
    const nextStars = starsEarned + 1;
    setConnectedCount(nextCount);
    setStarsEarned(nextStars);
    onScoreChange(nextStars);

    if (nextCount >= pattern.points.length) {
      const unlockedNext = Math.min(CONSTELLATIONS.length - 1, Math.max(maxUnlockedIdx, patternIdx + 1));
      if (unlockedNext > maxUnlockedIdx) {
        setMaxUnlockedIdx(unlockedNext);
        onSaveState?.({ maxIdx: unlockedNext });
      }

      setTimeout(() => {
        if (patternIdx >= CONSTELLATIONS.length - 1) {
          onGameOver({ score: nextStars, won: true });
        } else {
          setPatternIdx((p) => p + 1);
          setConnectedCount(1);
        }
      }, 450);
    }
  };

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-3.5">
      <div className="w-full flex items-center justify-between gap-2 text-xs text-[#8996A8]">
        <span className="font-medium text-[#A78BFA]">{pattern.name[language]}</span>
        <span className="font-mono-num">
          {patternIdx + 1} / {CONSTELLATIONS.length} · {starsEarned} ★
        </span>
      </div>

      {/* Level picker */}
      <div className="w-full flex gap-1.5 overflow-x-auto pb-1">
        {CONSTELLATIONS.map((c, idx) => {
          const locked = idx > maxUnlockedIdx;
          return (
            <button
              key={c.id}
              type="button"
              disabled={locked}
              onClick={() => selectPattern(idx)}
              className={`min-h-[32px] px-2.5 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                patternIdx === idx
                  ? 'bg-[#A78BFA] text-[#080D18]'
                  : locked
                    ? 'bg-[#111827] text-[#8996A8]/40 cursor-not-allowed'
                    : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
              }`}
            >
              L{idx + 1}
            </button>
          );
        })}
      </div>

      <div className="w-full aspect-square rounded-3xl bg-[#091020] border border-white/10 p-3">
        <svg viewBox="0 0 310 260" className="w-full h-full">
          {/* Guide faint path */}
          <polyline
            fill="none"
            stroke="#8996A8"
            strokeOpacity="0.2"
            strokeDasharray="4 5"
            strokeWidth="2"
            points={pattern.points.map((p) => `${p.x},${p.y}`).join(' ')}
          />

          {/* Connected glowing path */}
          <polyline
            fill="none"
            stroke="#A78BFA"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={pattern.points
              .slice(0, connectedCount)
              .map((p) => `${p.x},${p.y}`)
              .join(' ')}
          />

          {pattern.points.map((p, idx) => {
            const lit = idx < connectedCount;
            const isNext = idx === connectedCount;
            return (
              <g
                key={idx}
                role="button"
                tabIndex={0}
                aria-label={`Star ${idx + 1}`}
                onClick={() => handleStarTap(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleStarTap(idx);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isNext ? 22 : 18}
                  fill={lit ? '#A78BFA' : isNext ? '#6EB4FF' : '#172338'}
                  fillOpacity={lit ? 0.25 : isNext ? 0.22 : 0.7}
                  stroke={lit ? '#A78BFA' : isNext ? '#6EB4FF' : '#8996A8'}
                  strokeWidth={isNext ? 2 : 1}
                />
                <text
                  x={p.x}
                  y={p.y + 4}
                  textAnchor="middle"
                  fill="#F5F7FB"
                  fontSize="12"
                  fontWeight="700"
                >
                  {idx + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="text-xs text-[#8996A8] text-center">
        {language === 'id'
          ? `Ketuk bintang bernomor ${connectedCount + 1} untuk menyambung cahaya.`
          : `Tap star #${connectedCount + 1} to weave the constellation.`}
      </p>
    </div>
  );
};

export default StarlightConnectGame;
