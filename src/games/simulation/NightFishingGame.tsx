import React, { useEffect, useRef, useState } from 'react';
import { Anchor, Sparkles } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';

interface FishSpecies {
  id: string;
  name: { id: string; en: string };
  rarity: 'common' | 'rare' | 'legendary';
  spotId: string;
  value: number;
}

const SPOTS = [
  { id: 'pier', name: { id: 'Dermaga Tenang', en: 'Quiet Pier' }, minCatch: 0 },
  { id: 'cove', name: { id: 'Teluk Kunang', en: 'Firefly Cove' }, minCatch: 3 },
  { id: 'abyss', name: { id: 'Danau Bulan', en: 'Moonlit Lake' }, minCatch: 7 },
];

const FISH_LIST: FishSpecies[] = [
  { id: 'minnow', name: { id: 'Ikan Perak', en: 'Silver Minnow' }, rarity: 'common', spotId: 'pier', value: 10 },
  { id: 'carp', name: { id: 'Karper Senja', en: 'Dusk Carp' }, rarity: 'common', spotId: 'pier', value: 15 },
  { id: 'bluegill', name: { id: 'Biru Malam', en: 'Night Bluegill' }, rarity: 'rare', spotId: 'pier', value: 25 },
  { id: 'firefly_tetra', name: { id: 'Tetra Kunang', en: 'Firefly Tetra' }, rarity: 'common', spotId: 'cove', value: 20 },
  { id: 'eel', name: { id: 'Belut Kaca', en: 'Glass Eel' }, rarity: 'rare', spotId: 'cove', value: 35 },
  { id: 'lotus_koi', name: { id: 'Koi Teratai', en: 'Lotus Koi' }, rarity: 'legendary', spotId: 'cove', value: 60 },
  { id: 'moon_trout', name: { id: 'Trout Bulan', en: 'Moon Trout' }, rarity: 'rare', spotId: 'abyss', value: 45 },
  { id: 'star_catfish', name: { id: 'Lele Bintang', en: 'Starlight Catfish' }, rarity: 'legendary', spotId: 'abyss', value: 85 },
];

type FishingState = 'idle' | 'waiting' | 'bite';

interface SavedFishing {
  caughtIds: string[];
  totalCaught: number;
  rodLevel: number;
}

export const NightFishingGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  savedState,
  onSaveState,
  onScoreChange,
  onGameOver,
}) => {
  const init = (savedState as Partial<SavedFishing>) ?? {};
  const [spotId, setSpotId] = useState('pier');
  const [phase, setPhase] = useState<FishingState>('idle');
  const [caughtIds, setCaughtIds] = useState<string[]>(Array.isArray(init.caughtIds) ? init.caughtIds : []);
  const [totalCaught, setTotalCaught] = useState(typeof init.totalCaught === 'number' ? init.totalCaught : 0);
  const [sessionCatch, setSessionCatch] = useState(0);
  const [lastCatch, setLastCatch] = useState<FishSpecies | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const expireRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const rodLevel = 1 + Math.floor(totalCaught / 4);

  const clearTimers = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (expireRef.current) clearTimeout(expireRef.current);
  };

  useEffect(() => () => clearTimers(), []);

  const castLine = () => {
    if (isPaused || phase !== 'idle') return;
    clearTimers();
    audioEngine.play('splash');
    setPhase('waiting');
    setMessage(language === 'id' ? 'Menunggu pelampung bergerak...' : 'Watching the bobber...');

    const waitMs = Math.max(1000, 2600 - rodLevel * 180 + Math.random() * 1400);
    timerRef.current = setTimeout(() => {
      setPhase('bite');
      audioEngine.play('chime', 1.2);
      audioEngine.vibrate([20, 30, 20]);
      setMessage(language === 'id' ? 'Ada tarikan! Tarik sekarang!' : 'Bite! Reel it in now!');

      const windowMs = 1500 + rodLevel * 120;
      expireRef.current = setTimeout(() => {
        setPhase('idle');
        audioEngine.play('tap', 0.7);
        setMessage(language === 'id' ? 'Ikannya terlepas...' : 'The fish slipped away...');
      }, windowMs);
    }, waitMs);
  };

  const reelNow = () => {
    if (phase !== 'bite') return;
    clearTimers();
    setPhase('idle');

    const pool = FISH_LIST.filter((f) => f.spotId === spotId);
    const pick = pool[Math.floor(Math.random() * pool.length)] ?? FISH_LIST[0];
    const nextTotal = totalCaught + 1;
    const nextSession = sessionCatch + 1;
    const nextCaughtIds = caughtIds.includes(pick.id) ? caughtIds : [...caughtIds, pick.id];

    setTotalCaught(nextTotal);
    setSessionCatch(nextSession);
    setCaughtIds(nextCaughtIds);
    setLastCatch(pick);
    setMessage(`${pick.name[language]} (+${pick.value})`);

    audioEngine.play('score');
    audioEngine.vibrate(15);
    onScoreChange(nextSession);
    onSaveState?.({ caughtIds: nextCaughtIds, totalCaught: nextTotal, rodLevel });
  };

  return (
    <div className="w-full max-w-xl space-y-4">
      {/* Spots */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {SPOTS.map((s) => {
            const locked = totalCaught < s.minCatch;
            return (
              <button
                key={s.id}
                type="button"
                disabled={locked || phase !== 'idle'}
                onClick={() => {
                  audioEngine.play('tap');
                  setSpotId(s.id);
                }}
                className={`min-h-[38px] px-3 rounded-xl text-xs font-semibold border transition-colors ${
                  spotId === s.id
                    ? 'bg-[#6EB4FF] text-[#080D18] border-[#6EB4FF]'
                    : locked
                      ? 'bg-[#111827] text-[#8996A8]/50 border-white/5 cursor-not-allowed'
                      : 'bg-[#172338] text-[#F5F7FB] border-white/10'
                }`}
              >
                {s.name[language]} {locked ? `(${s.minCatch})` : ''}
              </button>
            );
          })}
        </div>
        <span className="text-xs font-mono-num text-[#8996A8]">
          {language === 'id' ? 'Joran Lv.' : 'Rod Lv.'} {rodLevel} · {caughtIds.length}/{FISH_LIST.length}
        </span>
      </div>

      {/* Lake Viewport */}
      <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[16/9] bg-[#0B1323] flex flex-col justify-between p-5">
        <img
          src="/src/assets/images/night_fishing_lake_1797177355940.jpg"
          alt="Midnight Fishing Lake"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-75 pointer-events-none"
        />
        <div className="relative flex items-center justify-between text-xs text-[#F5F7FB]">
          <span className="px-2.5 py-1 rounded-lg bg-[#080D18]/75 font-mono-num">
            {language === 'id' ? 'Tangkapan Sesi' : 'Session'}: {sessionCatch}
          </span>
          {lastCatch && (
            <span className="px-2.5 py-1 rounded-lg bg-[#080D18]/75 text-[#4ADE80]">
              {lastCatch.name[language]}
            </span>
          )}
        </div>

        {/* Bobber visual */}
        <div className="relative flex flex-col items-center justify-center my-auto">
          <div
            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-transform ${
              phase === 'bite'
                ? 'bg-[#4ADE80]/30 border-[#4ADE80] scale-125 animate-bounce'
                : phase === 'waiting'
                  ? 'bg-[#6EB4FF]/25 border-[#6EB4FF]'
                  : 'bg-[#080D18]/60 border-white/20'
            }`}
          >
            <Anchor className="w-5 h-5 text-[#F5F7FB]" />
          </div>
          {message && (
            <p className="mt-3 px-3 py-1 rounded-lg bg-[#080D18]/80 text-xs text-[#F5F7FB]">
              {message}
            </p>
          )}
        </div>

        <div className="relative flex gap-2">
          {phase === 'bite' ? (
            <button
              type="button"
              onClick={reelNow}
              className="flex-1 min-h-[48px] rounded-xl bg-[#4ADE80] text-[#080D18] text-sm font-bold"
            >
              {language === 'id' ? 'Tarik Sekarang!' : 'Reel Now!'}
            </button>
          ) : (
            <button
              type="button"
              disabled={phase === 'waiting'}
              onClick={castLine}
              className="flex-1 min-h-[48px] rounded-xl bg-[#6EB4FF] disabled:opacity-60 text-[#080D18] text-sm font-bold"
            >
              {phase === 'waiting'
                ? language === 'id'
                  ? 'Menunggu...'
                  : 'Waiting...'
                : language === 'id'
                  ? 'Lempar Kail'
                  : 'Cast Line'}
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              onGameOver({ score: Math.max(1, sessionCatch), won: sessionCatch >= 1 })
            }
            className="min-h-[48px] px-4 rounded-xl bg-[#111827]/90 border border-white/15 text-xs font-semibold text-[#F5F7FB]"
          >
            {language === 'id' ? 'Selesai' : 'Finish'}
          </button>
        </div>
      </div>

      {/* Fish Collection Log */}
      <div className="rounded-2xl bg-[#111827] border border-white/10 p-4 space-y-2">
        <p className="text-xs font-semibold text-[#F5F7FB] flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#6EB4FF]" />
          {language === 'id' ? 'Ensiklopedia Ikan Malam' : 'Midnight Fish Logbook'}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {FISH_LIST.map((f) => {
            const owned = caughtIds.includes(f.id);
            return (
              <div
                key={f.id}
                className={`rounded-xl px-2.5 py-2 text-xs border ${
                  owned
                    ? 'bg-[#172338] border-[#6EB4FF]/35 text-[#F5F7FB]'
                    : 'bg-[#080D18]/40 border-white/5 text-[#8996A8]'
                }`}
              >
                {owned ? f.name[language] : '???'}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default NightFishingGame;
