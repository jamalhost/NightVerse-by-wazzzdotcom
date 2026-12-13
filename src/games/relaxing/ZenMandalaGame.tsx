import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';

const PETAL_PITCHES = [1, 1.125, 1.25, 1.5, 1.667, 2];

const PETAL_META = [
  { id: 'c', label: { id: 'Bulan', en: 'Moon' }, color: '#6EB4FF' },
  { id: 'd', label: { id: 'Kabut', en: 'Mist' }, color: '#818CF8' },
  { id: 'e', label: { id: 'Aura', en: 'Aura' }, color: '#A78BFA' },
  { id: 'g', label: { id: 'Bintang', en: 'Star' }, color: '#38BDF8' },
  { id: 'a', label: { id: 'Rimba', en: 'Grove' }, color: '#4ADE80' },
  { id: 'c2', label: { id: 'Fajar', en: 'Dawn' }, color: '#E879F9' },
];

const ZEN_LEVELS: Array<{ level: number; name: { id: string; en: string }; sequence: number[] }> = [
  { level: 1, name: { id: 'Lv 1 · Embun Tenang', en: 'Lv 1 · Quiet Dew' }, sequence: [0, 2, 4] },
  { level: 2, name: { id: 'Lv 2 · Riak Danau', en: 'Lv 2 · Lake Ripple' }, sequence: [1, 3, 5, 2] },
  { level: 3, name: { id: 'Lv 3 · Angin Malam', en: 'Lv 3 · Night Breeze' }, sequence: [0, 4, 2, 5, 1] },
  { level: 4, name: { id: 'Lv 4 · Cahaya Utara', en: 'Lv 4 · Borealis' }, sequence: [5, 3, 1, 4, 0, 2] },
  { level: 5, name: { id: 'Lv 5 · Lentera Langit', en: 'Lv 5 · Sky Lantern' }, sequence: [2, 0, 4, 5, 3, 1, 4] },
  { level: 6, name: { id: 'Lv 6 · Harmoni Purnama', en: 'Lv 6 · Full Moon Choir' }, sequence: [0, 2, 4, 5, 3, 1, 4, 5] },
  { level: 7, name: { id: 'Lv 7 · Gema Samudra', en: 'Lv 7 · Ocean Echo' }, sequence: [4, 2, 0, 1, 3, 5, 2, 4, 0] },
  { level: 8, name: { id: 'Lv 8 · Simfoni Kosmos', en: 'Lv 8 · Cosmos Symphony' }, sequence: [0, 3, 5, 2, 4, 1, 5, 3, 0, 4] },
];

export const ZenMandalaGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  savedState,
  onSaveState,
  onScoreChange,
  onGameOver,
}) => {
  const initialMax =
    typeof (savedState as { maxLvl?: number })?.maxLvl === 'number'
      ? Math.max(0, Math.min(ZEN_LEVELS.length - 1, (savedState as { maxLvl: number }).maxLvl))
      : 0;

  const [maxUnlocked, setMaxUnlocked] = useState(initialMax);
  const [levelIdx, setLevelIdx] = useState(0);
  const [freeMode, setFreeMode] = useState(false);
  const [phase, setPhase] = useState<'listening' | 'input' | 'cleared'>('listening');
  const [activePetal, setActivePetal] = useState<number | null>(null);
  const [echoStep, setEchoStep] = useState(0);
  const [score, setScore] = useState(0);
  const [hintText, setHintText] = useState<string>('');

  const timersRef = useRef<number[]>([]);
  const clearAllTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const currentLevel = ZEN_LEVELS[levelIdx];

  const playSequence = useCallback(
    (idx: number) => {
      clearAllTimers();
      const seq = ZEN_LEVELS[idx].sequence;
      setPhase('listening');
      setEchoStep(0);
      setHintText(language === 'id' ? 'Dengarkan urutan nadanya...' : 'Listen to the gentle notes...');

      seq.forEach((petalIdx, step) => {
        const startId = window.setTimeout(() => {
          setActivePetal(petalIdx);
          audioEngine.play('chime', PETAL_PITCHES[petalIdx]);
        }, 380 + step * 560);

        const endId = window.setTimeout(() => {
          setActivePetal((curr) => (curr === petalIdx ? null : curr));
        }, 380 + step * 560 + 360);

        timersRef.current.push(startId, endId);
      });

      const doneId = window.setTimeout(() => {
        setActivePetal(null);
        setPhase('input');
        setHintText(language === 'id' ? 'Ketuk kelopak sesuai urutan.' : 'Echo the petal sequence.');
      }, 380 + seq.length * 560 + 180);

      timersRef.current.push(doneId);
    },
    [clearAllTimers, language]
  );

  useEffect(() => {
    if (!freeMode && !isPaused) {
      playSequence(levelIdx);
    } else {
      clearAllTimers();
      setActivePetal(null);
    }
    return clearAllTimers;
  }, [levelIdx, freeMode, isPaused, playSequence, clearAllTimers]);

  const handlePetalTap = useCallback(
    (petalIdx: number) => {
      if (isPaused) return;
      audioEngine.unlockFromGesture();
      audioEngine.play('chime', PETAL_PITCHES[petalIdx]);
      setActivePetal(petalIdx);
      const pulseOff = window.setTimeout(() => {
        setActivePetal((curr) => (curr === petalIdx ? null : curr));
      }, 260);
      timersRef.current.push(pulseOff);

      if (freeMode) {
        const nextScore = score + 5;
        setScore(nextScore);
        onScoreChange(nextScore);
        return;
      }

      if (phase !== 'input') return;

      const expected = currentLevel.sequence[echoStep];
      if (petalIdx === expected) {
        const nextStep = echoStep + 1;
        setEchoStep(nextStep);

        if (nextStep >= currentLevel.sequence.length) {
          const gained = 100 + currentLevel.level * 25;
          const nextScore = score + gained;
          setScore(nextScore);
          onScoreChange(nextScore);
          setPhase('cleared');
          setHintText(
            language === 'id'
              ? 'Harmoni selaras! Menuju nada berikutnya...'
              : 'Harmony aligned! Advancing...'
          );
          audioEngine.play('score');

          const nextMax = Math.max(maxUnlocked, Math.min(ZEN_LEVELS.length - 1, levelIdx + 1));
          setMaxUnlocked(nextMax);
          onSaveState?.({ maxLvl: nextMax });

          const advId = window.setTimeout(() => {
            if (levelIdx + 1 < ZEN_LEVELS.length) {
              setLevelIdx((v) => v + 1);
            } else {
              onGameOver({ score: nextScore, won: true });
            }
          }, 950);
          timersRef.current.push(advId);
        }
      } else {
        // Gentle non-punitive retry: softly replay sequence
        setHintText(
          language === 'id'
            ? 'Nada sedikit bergeser — dengarkan ulang dengan tenang.'
            : 'Softly off-note — listening again gently.'
        );
        const retryId = window.setTimeout(() => {
          playSequence(levelIdx);
        }, 650);
        timersRef.current.push(retryId);
      }
    },
    [
      isPaused,
      freeMode,
      score,
      onScoreChange,
      phase,
      currentLevel,
      echoStep,
      language,
      maxUnlocked,
      levelIdx,
      onSaveState,
      onGameOver,
      playSequence,
    ]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < 6) {
        e.preventDefault();
        handlePetalTap(idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlePetalTap]);

  return (
    <div className="w-full max-w-lg flex flex-col items-center gap-4">
      {/* Level & Mode Header */}
      <div className="w-full flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {ZEN_LEVELS.map((lvl, idx) => {
            const locked = idx > maxUnlocked;
            const active = !freeMode && idx === levelIdx;
            return (
              <button
                key={lvl.level}
                type="button"
                disabled={locked}
                onClick={() => {
                  setFreeMode(false);
                  setLevelIdx(idx);
                }}
                className={`min-h-[36px] px-2.5 rounded-lg text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#A78BFA] text-[#080D18]'
                    : locked
                      ? 'bg-[#111827] text-[#8996A8]/40 cursor-not-allowed'
                      : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
                }`}
              >
                Lv {lvl.level}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            audioEngine.play('tap');
            setFreeMode((f) => !f);
          }}
          className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold border transition-colors ${
            freeMode
              ? 'bg-[#4ADE80]/20 border-[#4ADE80]/50 text-[#4ADE80]'
              : 'bg-[#172338] border-white/10 text-[#8996A8] hover:text-[#F5F7FB]'
          }`}
        >
          {freeMode
            ? language === 'id'
              ? 'Mode Bebas: Aktif'
              : 'Free Mode: On'
            : language === 'id'
              ? 'Mode Bebas'
              : 'Free Harmony'}
        </button>
      </div>

      {/* Status + Replay */}
      <div className="w-full flex items-center justify-between gap-2 rounded-xl bg-[#111827] border border-white/[0.08] px-4 py-2.5 text-xs">
        <div className="min-w-0">
          <p className="font-semibold text-[#F5F7FB] truncate">
            {freeMode
              ? language === 'id'
                ? 'Ruang Harmoni Bebas'
                : 'Free Harmony Sanctuary'
              : currentLevel.name[language]}
          </p>
          <p className="text-[#8996A8] truncate">
            {freeMode
              ? language === 'id'
                ? 'Sentuh kelopak mana saja atau tekan tombol 1–6.'
                : 'Tap any glowing petal or press keys 1–6.'
              : hintText}
          </p>
        </div>
        {!freeMode && (
          <button
            type="button"
            onClick={() => playSequence(levelIdx)}
            disabled={phase === 'listening'}
            className="min-h-[36px] px-3 rounded-lg bg-[#172338] text-[#6EB4FF] hover:bg-[#1E2E4A] disabled:opacity-50 inline-flex items-center gap-1.5 shrink-0 font-medium"
          >
            <Volume2 className="w-3.5 h-3.5" />
            {language === 'id' ? 'Putar Ulang' : 'Replay'}
          </button>
        )}
      </div>

      {/* Radial Mandala Chime Ring */}
      <div className="relative w-[300px] h-[300px] sm:w-[340px] sm:h-[340px] rounded-full bg-[#111827] border border-white/[0.08] flex items-center justify-center shadow-lg">
        {/* Decorative Rings */}
        <div className="absolute inset-8 rounded-full border border-white/[0.05] pointer-events-none" />
        <div className="absolute inset-20 rounded-full border border-white/[0.06] pointer-events-none" />

        {/* Center Orb */}
        <div className="w-24 h-24 rounded-full bg-[#172338] border border-white/10 flex flex-col items-center justify-center text-center px-2 z-10">
          <Sparkles className="w-5 h-5 text-[#A78BFA] mb-1" />
          <span className="text-xs font-mono-num font-bold text-[#F5F7FB]">
            {freeMode
              ? `${score} pts`
              : `${echoStep}/${currentLevel.sequence.length}`}
          </span>
        </div>

        {/* 6 Petals */}
        {PETAL_META.map((petal, idx) => {
          const angle = ((idx * 60 - 90) * Math.PI) / 180;
          const radius = 104;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          const lit = activePetal === idx;

          return (
            <button
              key={petal.id}
              type="button"
              onClick={() => handlePetalTap(idx)}
              aria-label={`${petal.label[language]} (${idx + 1})`}
              style={{
                transform: `translate(${x}px, ${y}px) scale(${lit ? 1.12 : 1})`,
                borderColor: lit ? petal.color : 'rgba(255,255,255,0.12)',
                backgroundColor: lit ? `${petal.color}38` : '#172338',
                boxShadow: lit ? `0 0 24px ${petal.color}66` : undefined,
              }}
              className="absolute w-[68px] h-[68px] sm:w-[74px] sm:h-[74px] rounded-full border-2 flex flex-col items-center justify-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#6EB4FF]"
            >
              <span
                className="w-2.5 h-2.5 rounded-full mb-1"
                style={{ backgroundColor: petal.color }}
              />
              <span className="text-[11px] font-semibold text-[#F5F7FB]">
                {petal.label[language]}
              </span>
            </button>
          );
        })}
      </div>

      {/* End / Save Relaxing Session Button */}
      <button
        type="button"
        onClick={() => {
          audioEngine.play('tap');
          onGameOver({ score, won: score > 0 });
        }}
        className="min-h-[40px] px-4 rounded-xl bg-[#172338] text-xs font-medium text-[#8996A8] hover:text-[#F5F7FB] border border-white/10"
      >
        {language === 'id' ? 'Selesaikan & Catat Skor' : 'Finish & Record Score'}
      </button>
    </div>
  );
};

export default ZenMandalaGame;
