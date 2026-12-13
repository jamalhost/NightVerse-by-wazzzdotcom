import React, { useEffect, useState } from 'react';
import { Moon, Pause, Play } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps, Language } from '../../types';

interface BreathPreset {
  id: string;
  level: number;
  name: Record<Language, string>;
  inhale: number;
  hold: number;
  exhale: number;
  rest: number;
}

const BREATH_PRESETS: BreathPreset[] = [
  {
    id: 'box',
    level: 1,
    name: { id: 'Lv 1 · Kotak 4-4-4-4', en: 'Lv 1 · Box 4-4-4-4' },
    inhale: 4,
    hold: 4,
    exhale: 4,
    rest: 4,
  },
  {
    id: 'sleep',
    level: 2,
    name: { id: 'Lv 2 · Lelap 4-7-8', en: 'Lv 2 · Deep 4-7-8' },
    inhale: 4,
    hold: 7,
    exhale: 8,
    rest: 1,
  },
  {
    id: 'coherent',
    level: 3,
    name: { id: 'Lv 3 · Koheren 5-5', en: 'Lv 3 · Coherent 5-5' },
    inhale: 5,
    hold: 0,
    exhale: 5,
    rest: 0,
  },
  {
    id: 'tide',
    level: 4,
    name: { id: 'Lv 4 · Ombak 4-6', en: 'Lv 4 · Night Tide 4-6' },
    inhale: 4,
    hold: 2,
    exhale: 6,
    rest: 2,
  },
];

type PhaseKey = 'inhale' | 'hold' | 'exhale' | 'rest';

export const BreathLanternGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  onScoreChange,
  onGameOver,
}) => {
  const [presetIdx, setPresetIdx] = useState(0);
  const [active, setActive] = useState(true);
  const [phase, setPhase] = useState<PhaseKey>('inhale');
  const [secLeft, setSecLeft] = useState(BREATH_PRESETS[0].inhale);
  const [cycles, setCycles] = useState(0);

  const preset = BREATH_PRESETS[presetIdx];

  const selectPreset = (idx: number) => {
    audioEngine.play('tap');
    setPresetIdx(idx);
    setPhase('inhale');
    setSecLeft(BREATH_PRESETS[idx].inhale);
    setActive(true);
  };

  useEffect(() => {
    if (isPaused || !active) return;

    const id = window.setInterval(() => {
      setSecLeft((prev) => {
        if (prev > 1) return prev - 1;

        // Transition to next non-zero phase
        const order: PhaseKey[] = ['inhale', 'hold', 'exhale', 'rest'];
        const curIdx = order.indexOf(phase);
        for (let offset = 1; offset <= 4; offset++) {
          const nextPhase = order[(curIdx + offset) % 4];
          const dur = preset[nextPhase];
          if (dur > 0) {
            if (nextPhase === 'inhale') {
              setCycles((c) => {
                const nc = c + 1;
                onScoreChange(nc * 25);
                return nc;
              });
            }
            setPhase(nextPhase);
            audioEngine.play('chime', nextPhase === 'inhale' ? 1.25 : nextPhase === 'exhale' ? 0.95 : 1.1);
            return dur;
          }
        }
        return preset.inhale;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [isPaused, active, phase, preset, onScoreChange]);

  const phaseLabel: Record<PhaseKey, Record<Language, string>> = {
    inhale: { id: 'Tarik Napas Perlahan', en: 'Inhale Gently' },
    hold: { id: 'Tahan Sebentar', en: 'Hold Softly' },
    exhale: { id: 'Hembuskan Tenang', en: 'Exhale Slowly' },
    rest: { id: 'Jeda Hening', en: 'Quiet Rest' },
  };

  const haloScale =
    phase === 'inhale' || phase === 'hold' ? 'scale-110' : 'scale-75';

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-5">
      {/* Preset Level Picker */}
      <div className="w-full flex flex-wrap gap-1.5 justify-center">
        {BREATH_PRESETS.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectPreset(idx)}
            className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors ${
              idx === presetIdx
                ? 'bg-[#A78BFA] text-[#080D18]'
                : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
            }`}
          >
            {p.name[language]}
          </button>
        ))}
      </div>

      {/* Breathing Halo Orb */}
      <div className="relative w-64 h-64 rounded-full bg-[#111827] border border-white/[0.08] flex items-center justify-center">
        <div
          className={`w-44 h-44 rounded-full bg-[#A78BFA]/20 border border-[#A78BFA]/50 flex flex-col items-center justify-center transition-transform duration-1000 ease-in-out ${haloScale}`}
        >
          <Moon className="w-6 h-6 text-[#6EB4FF] mb-1" />
          <p className="text-3xl font-mono-num font-bold text-[#F5F7FB]">{secLeft}s</p>
          <p className="text-xs font-medium text-[#A78BFA] mt-1">{phaseLabel[phase][language]}</p>
        </div>
      </div>

      <p className="text-xs font-mono-num text-[#8996A8]">
        {language === 'id' ? 'Siklus tenang selesai' : 'Calm cycles completed'}: {cycles}
      </p>

      <div className="flex gap-2.5 w-full max-w-xs">
        <button
          type="button"
          onClick={() => {
            audioEngine.play('tap');
            setActive((a) => !a);
          }}
          className="flex-1 min-h-[44px] rounded-xl bg-[#172338] border border-white/10 text-xs font-semibold text-[#F5F7FB] inline-flex items-center justify-center gap-1.5"
        >
          {active ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {active ? (language === 'id' ? 'Jeda Irama' : 'Pause') : language === 'id' ? 'Lanjut' : 'Resume'}
        </button>
        <button
          type="button"
          onClick={() => {
            audioEngine.play('win');
            onGameOver({ score: Math.max(25, cycles * 25), won: true });
          }}
          className="flex-1 min-h-[44px] rounded-xl bg-[#6EB4FF] text-[#080D18] text-xs font-bold hover:bg-[#8AC3FF]"
        >
          {language === 'id' ? 'Selesai' : 'Complete'}
        </button>
      </div>
    </div>
  );
};

export default BreathLanternGame;
