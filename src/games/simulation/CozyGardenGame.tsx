import React, { useEffect, useState } from 'react';
import { Droplets, Flower2, Sprout } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';

interface SeedType {
  id: string;
  name: { id: string; en: string };
  color: string;
  rewardStars: number;
  unlockAt: number;
}

const SEEDS: SeedType[] = [
  { id: 'jasmine', name: { id: 'Melati Malam', en: 'Night Jasmine' }, color: '#F5F7FB', rewardStars: 10, unlockAt: 0 },
  { id: 'orchid', name: { id: 'Anggrek Bulan', en: 'Moon Orchid' }, color: '#A78BFA', rewardStars: 16, unlockAt: 0 },
  { id: 'fern', name: { id: 'Pakis Bintang', en: 'Star Fern' }, color: '#4ADE80', rewardStars: 22, unlockAt: 3 },
  { id: 'lotus', name: { id: 'Teratai Indigo', en: 'Indigo Lotus' }, color: '#6EB4FF', rewardStars: 30, unlockAt: 6 },
];

interface PotState {
  seedId: string | null;
  stage: 0 | 1 | 2 | 3; // 0 empty, 1 seed, 2 sprout, 3 bloom
  watered: boolean;
}

interface SavedGarden {
  pots: PotState[];
  totalHarvests: number;
  stars: number;
}

const DEFAULT_POTS: PotState[] = Array.from({ length: 6 }, () => ({
  seedId: null,
  stage: 0,
  watered: false,
}));

export const CozyGardenGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  savedState,
  onSaveState,
  onScoreChange,
  onGameOver,
}) => {
  const init = (savedState as Partial<SavedGarden>) ?? {};
  const [pots, setPots] = useState<PotState[]>(
    Array.isArray(init.pots) && init.pots.length === 6 ? init.pots : DEFAULT_POTS
  );
  const [selectedSeed, setSelectedSeed] = useState<string>('jasmine');
  const [totalHarvests, setTotalHarvests] = useState(
    typeof init.totalHarvests === 'number' ? init.totalHarvests : 0
  );
  const [stars, setStars] = useState(typeof init.stars === 'number' ? init.stars : 0);
  const [sessionHarvests, setSessionHarvests] = useState(0);

  // Gentle auto-growth for watered plants every 2.2s
  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setPots((prev) => {
        let changed = false;
        const next = prev.map((pot) => {
          if (pot.seedId && pot.watered && pot.stage < 3) {
            changed = true;
            return {
              ...pot,
              stage: (pot.stage + 1) as 1 | 2 | 3,
              watered: false,
            };
          }
          return pot;
        });
        if (changed) {
          onSaveState?.({ pots: next, totalHarvests, stars });
        }
        return next;
      });
    }, 2200);
    return () => clearInterval(id);
  }, [isPaused, onSaveState, totalHarvests, stars]);

  const handlePotTap = (idx: number) => {
    if (isPaused) return;
    const pot = pots[idx];

    // Empty -> Plant seed
    if (!pot.seedId) {
      audioEngine.play('tap');
      const next = pots.map((p, i) =>
        i === idx ? { seedId: selectedSeed, stage: 1 as const, watered: false } : p
      );
      setPots(next);
      onSaveState?.({ pots: next, totalHarvests, stars });
      return;
    }

    // Growing & dry -> Water
    if (pot.stage < 3 && !pot.watered) {
      audioEngine.play('water');
      audioEngine.vibrate(10);
      const next = pots.map((p, i) => (i === idx ? { ...p, watered: true } : p));
      setPots(next);
      onSaveState?.({ pots: next, totalHarvests, stars });
      return;
    }

    // Bloom -> Harvest
    if (pot.stage === 3) {
      const seedInfo = SEEDS.find((s) => s.id === pot.seedId) ?? SEEDS[0];
      const nextHarvests = totalHarvests + 1;
      const nextSession = sessionHarvests + 1;
      const nextStars = stars + seedInfo.rewardStars;
      const next = pots.map((p, i) =>
        i === idx ? { seedId: null, stage: 0 as const, watered: false } : p
      );
      setPots(next);
      setTotalHarvests(nextHarvests);
      setSessionHarvests(nextSession);
      setStars(nextStars);
      onScoreChange(nextSession);
      onSaveState?.({ pots: next, totalHarvests: nextHarvests, stars: nextStars });
      audioEngine.play('chime');
      audioEngine.vibrate([12, 20, 12]);
    }
  };

  return (
    <div className="w-full max-w-xl space-y-4">
      {/* Banner */}
      <div className="relative rounded-2xl overflow-hidden border border-white/10 p-4 flex items-center justify-between gap-4">
        <img
          src="/src/assets/images/cozy_garden_greenhouse_1797177356476.jpg"
          alt="Midnight Glasshouse"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
        />
        <div className="relative">
          <p className="text-xs text-[#8996A8]">
            {language === 'id' ? 'Koleksi Bintang' : 'Greenhouse Stars'}
          </p>
          <p className="text-xl font-bold font-mono-num text-[#4ADE80]">{stars} ★</p>
        </div>
        <button
          type="button"
          onClick={() =>
            onGameOver({ score: Math.max(1, sessionHarvests), won: sessionHarvests >= 1 })
          }
          className="relative min-h-[42px] px-4 rounded-xl bg-[#172338] border border-white/15 text-xs font-semibold text-[#F5F7FB]"
        >
          {language === 'id' ? 'Simpan & Selesai' : 'Finish Session'}
        </button>
      </div>

      {/* Seed Selector */}
      <div className="flex flex-wrap gap-2">
        {SEEDS.map((s) => {
          const locked = totalHarvests < s.unlockAt;
          return (
            <button
              key={s.id}
              type="button"
              disabled={locked}
              onClick={() => setSelectedSeed(s.id)}
              className={`min-h-[38px] px-3 rounded-xl text-xs font-semibold border transition-colors ${
                selectedSeed === s.id
                  ? 'bg-[#4ADE80] text-[#080D18] border-[#4ADE80]'
                  : locked
                    ? 'bg-[#111827] text-[#8996A8]/50 border-white/5 cursor-not-allowed'
                    : 'bg-[#172338] text-[#F5F7FB] border-white/10'
              }`}
            >
              {s.name[language]} {locked ? `(${s.unlockAt})` : ''}
            </button>
          );
        })}
      </div>

      {/* 6 Garden Pots */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {pots.map((pot, idx) => {
          const seed = SEEDS.find((s) => s.id === pot.seedId);
          const actionLabel = !pot.seedId
            ? language === 'id'
              ? 'Tanam'
              : 'Plant'
            : pot.stage < 3
              ? pot.watered
                ? language === 'id'
                  ? 'Tumbuh...'
                  : 'Growing...'
                : language === 'id'
                  ? 'Siram'
                  : 'Water'
              : language === 'id'
                ? 'Panen!'
                : 'Harvest!';

          return (
            <button
              key={idx}
              type="button"
              onClick={() => handlePotTap(idx)}
              className={`rounded-2xl p-4 border flex flex-col items-center justify-center gap-2 min-h-[132px] transition-colors ${
                pot.stage === 3
                  ? 'bg-[#4ADE80]/15 border-[#4ADE80]'
                  : 'bg-[#111827] border-white/10 hover:border-[#6EB4FF]/40'
              }`}
            >
              {!pot.seedId && <div className="w-10 h-10 rounded-full bg-[#172338] border border-dashed border-white/20" />}
              {pot.seedId && pot.stage === 1 && (
                <div className="flex items-center gap-1 text-[#8996A8]">
                  <Droplets className={`w-6 h-6 ${pot.watered ? 'text-[#6EB4FF]' : ''}`} />
                </div>
              )}
              {pot.seedId && pot.stage === 2 && (
                <Sprout className={`w-8 h-8 ${pot.watered ? 'text-[#6EB4FF]' : 'text-[#4ADE80]'}`} />
              )}
              {pot.seedId && pot.stage === 3 && (
                <Flower2 className="w-9 h-9" style={{ color: seed?.color ?? '#4ADE80' }} />
              )}

              <div className="text-center">
                <p className="text-xs font-semibold text-[#F5F7FB]">
                  {seed ? seed.name[language] : language === 'id' ? `Pot #${idx + 1}` : `Pot #${idx + 1}`}
                </p>
                <p className="text-[11px] text-[#6EB4FF] mt-0.5">{actionLabel}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CozyGardenGame;
