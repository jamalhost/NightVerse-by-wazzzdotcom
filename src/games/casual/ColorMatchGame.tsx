import React, { useCallback, useEffect, useState } from 'react';
import { Flame, Heart, Timer } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps, Language } from '../../types';

interface SwatchDef {
  id: string;
  label: Record<Language, string>;
  hex: string;
}

const SWATCHES: SwatchDef[] = [
  { id: 'blue', label: { id: 'Biru', en: 'Blue' }, hex: '#6EB4FF' },
  { id: 'violet', label: { id: 'Ungu', en: 'Violet' }, hex: '#A78BFA' },
  { id: 'green', label: { id: 'Hijau', en: 'Green' }, hex: '#4ADE80' },
  { id: 'crimson', label: { id: 'Merah', en: 'Crimson' }, hex: '#FB7185' },
];

const SPEED_LEVELS = [
  { level: 1, name: { id: 'Lv 1 · Santai', en: 'Lv 1 · Calm' }, seconds: 45 },
  { level: 2, name: { id: 'Lv 2 · Cepat', en: 'Lv 2 · Brisk' }, seconds: 35 },
  { level: 3, name: { id: 'Lv 3 · Kilat', en: 'Lv 3 · Blitz' }, seconds: 25 },
];

interface PromptCard {
  mode: 'ink' | 'word';
  wordIdx: number;
  inkIdx: number;
}

function generateCard(level: number): PromptCard {
  const wordIdx = Math.floor(Math.random() * SWATCHES.length);
  let inkIdx = Math.floor(Math.random() * SWATCHES.length);
  // Higher likelihood of Stroop mismatch on level 2+
  if (level >= 2 && inkIdx === wordIdx && Math.random() < 0.7) {
    inkIdx = (wordIdx + 1 + Math.floor(Math.random() * 3)) % SWATCHES.length;
  }
  const mode = Math.random() < 0.55 ? 'ink' : 'word';
  return { mode, wordIdx, inkIdx };
}

export const ColorMatchGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  onScoreChange,
  onGameOver,
}) => {
  const [speedIdx, setSpeedIdx] = useState(0);
  const [card, setCard] = useState<PromptCard>(() => generateCard(1));
  const [timeLeft, setTimeLeft] = useState(SPEED_LEVELS[0].seconds);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [ended, setEnded] = useState(false);

  const selectSpeed = (idx: number) => {
    audioEngine.play('tap');
    setSpeedIdx(idx);
    setTimeLeft(SPEED_LEVELS[idx].seconds);
    setLives(3);
    setScore(0);
    setStreak(0);
    setEnded(false);
    setCard(generateCard(SPEED_LEVELS[idx].level));
    onScoreChange(0);
  };

  useEffect(() => {
    if (isPaused || ended) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isPaused, ended]);

  useEffect(() => {
    if (timeLeft === 0 && !ended) {
      setEnded(true);
      onGameOver({ score, won: score >= 100 });
    }
  }, [timeLeft, ended, score, onGameOver]);

  const handleChoice = useCallback(
    (chosenIdx: number) => {
      if (isPaused || ended) return;
      audioEngine.unlockFromGesture();
      const targetIdx = card.mode === 'ink' ? card.inkIdx : card.wordIdx;

      if (chosenIdx === targetIdx) {
        const nextStreak = streak + 1;
        const gained = 15 + Math.min(25, Math.floor(nextStreak / 2) * 5) + speedIdx * 5;
        const nextScore = score + gained;
        setStreak(nextStreak);
        setScore(nextScore);
        onScoreChange(nextScore);
        setCard(generateCard(SPEED_LEVELS[speedIdx].level));
        audioEngine.play('score');
      } else {
        const nextLives = lives - 1;
        setStreak(0);
        setLives(nextLives);
        audioEngine.play('lose');
        audioEngine.vibrate([30, 30]);
        if (nextLives <= 0) {
          setEnded(true);
          onGameOver({ score, won: false });
        } else {
          setCard(generateCard(SPEED_LEVELS[speedIdx].level));
        }
      }
    },
    [isPaused, ended, card, streak, speedIdx, score, onScoreChange, lives, onGameOver]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < SWATCHES.length) {
        e.preventDefault();
        handleChoice(idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleChoice]);

  const promptWord = SWATCHES[card.wordIdx].label[language];
  const promptColor = SWATCHES[card.inkIdx].hex;

  return (
    <div className="w-full max-w-md flex flex-col gap-4">
      {/* Speed Level Selector */}
      <div className="flex flex-wrap items-center gap-1.5">
        {SPEED_LEVELS.map((lvl, idx) => {
          const active = idx === speedIdx;
          return (
            <button
              key={lvl.level}
              type="button"
              onClick={() => selectSpeed(idx)}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold transition-colors ${
                active
                  ? 'bg-[#6EB4FF] text-[#080D18]'
                  : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
              }`}
            >
              {lvl.name[language]}
            </button>
          );
        })}
      </div>

      {/* Timer / Streak / Hearts Bar */}
      <div className="flex items-center justify-between rounded-xl bg-[#111827] border border-white/[0.08] px-4 py-2.5 text-xs font-mono-num">
        <span className="inline-flex items-center gap-1.5 text-[#6EB4FF] font-semibold">
          <Timer className="w-4 h-4" />
          {timeLeft}s
        </span>
        <span className="inline-flex items-center gap-1.5 text-[#4ADE80]">
          <Flame className="w-4 h-4" />
          {streak}x
        </span>
        <span className="inline-flex items-center gap-1" aria-label={`Lives: ${lives}`}>
          {[0, 1, 2].map((i) => (
            <Heart
              key={i}
              className={`w-4 h-4 ${i < lives ? 'fill-[#FB7185] text-[#FB7185]' : 'text-[#8996A8]/30'}`}
            />
          ))}
        </span>
      </div>

      {/* Target Stroop Card */}
      <div className="rounded-2xl bg-[#111827] border border-white/[0.08] p-7 text-center space-y-3">
        <p className="text-xs font-bold tracking-wider uppercase text-[#8996A8]">
          {card.mode === 'ink'
            ? language === 'id'
              ? 'PILIH WARNA TINTA'
              : 'MATCH INK COLOR'
            : language === 'id'
              ? 'PILIH ARTI KATA'
              : 'MATCH WORD MEANING'}
        </p>
        <p
          className="text-4xl sm:text-5xl font-extrabold tracking-wide select-none"
          style={{ color: promptColor }}
        >
          {promptWord}
        </p>
      </div>

      {/* 4 Swatch Buttons */}
      <div className="grid grid-cols-2 gap-3">
        {SWATCHES.map((sw, idx) => (
          <button
            key={sw.id}
            type="button"
            disabled={isPaused || ended}
            onClick={() => handleChoice(idx)}
            className="min-h-[60px] rounded-xl bg-[#172338] hover:bg-[#1E2E4A] border border-white/10 px-4 py-3 flex items-center justify-between gap-2 transition-colors active:scale-[0.98]"
          >
            <span className="flex items-center gap-2.5">
              <span
                className="w-5 h-5 rounded-full shrink-0"
                style={{ backgroundColor: sw.hex }}
              />
              <span className="text-sm font-bold text-[#F5F7FB]">{sw.label[language]}</span>
            </span>
            <span className="text-[11px] font-mono-num text-[#8996A8]">{idx + 1}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ColorMatchGame;
