import React, { useEffect, useState } from 'react';
import { Flame, FlaskConical, RotateCcw, Snowflake } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';
import {
  type IngredientId,
  matchesPotionRecipe,
  POTION_INGREDIENTS,
  POTION_ORDERS,
} from './potionData';

const EMPTY_POT: Record<IngredientId, number> = {
  moonleaf: 0,
  stardust: 0,
  nightdew: 0,
  ember: 0,
};

export const PotionLabGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  savedState,
  onSaveState,
  onScoreChange,
  onGameOver,
}) => {
  const initialUnlocked =
    typeof (savedState as { maxLvl?: number })?.maxLvl === 'number'
      ? Math.max(1, Math.min(POTION_ORDERS.length, (savedState as { maxLvl: number }).maxLvl))
      : 1;

  const [maxUnlocked, setMaxUnlocked] = useState(initialUnlocked);
  const [orderIdx, setOrderIdx] = useState(0);
  const [pot, setPot] = useState<Record<IngredientId, number>>({ ...EMPTY_POT });
  const [temp, setTemp] = useState(32);
  const [heater, setHeater] = useState<'heat' | 'cool' | 'idle'>('idle');
  const [score, setScore] = useState(0);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const order = POTION_ORDERS[orderIdx];
  const inTempBand = temp >= order.idealTempMin && temp <= order.idealTempMax;

  useEffect(() => {
    if (isPaused || heater === 'idle') return;
    const id = window.setInterval(() => {
      setTemp((t) => {
        if (heater === 'heat') return Math.min(100, t + 4);
        return Math.max(20, t - 4);
      });
    }, 260);
    return () => window.clearInterval(id);
  }, [isPaused, heater]);

  const addIngredient = (ingId: IngredientId) => {
    if (isPaused) return;
    audioEngine.unlockFromGesture();
    audioEngine.play('water', 1.1);
    setStatusMsg(null);
    setPot((prev) => ({ ...prev, [ingId]: Math.min(5, prev[ingId] + 1) }));
  };

  const resetPot = () => {
    audioEngine.play('tap');
    setPot({ ...EMPTY_POT });
    setTemp(32);
    setHeater('idle');
    setStatusMsg(null);
  };

  const handleServe = () => {
    if (isPaused) return;
    audioEngine.unlockFromGesture();

    if (!matchesPotionRecipe(pot, order.recipe)) {
      audioEngine.play('lose');
      setStatusMsg(
        language === 'id'
          ? 'Takaran bahan belum sesuai pesanan! Kosongkan kuali lalu coba lagi.'
          : 'Ingredient ratio does not match the order! Clear cauldron and retry.'
      );
      return;
    }

    if (!inTempBand) {
      audioEngine.play('lose');
      setStatusMsg(
        language === 'id'
          ? `Suhu kuali harus di antara ${order.idealTempMin}°C – ${order.idealTempMax}°C!`
          : `Cauldron temperature must be between ${order.idealTempMin}°C and ${order.idealTempMax}°C!`
      );
      return;
    }

    const nextScore = score + order.reward;
    setScore(nextScore);
    onScoreChange(nextScore);
    audioEngine.play('score');
    audioEngine.vibrate([20, 30]);

    const nextMax = Math.min(POTION_ORDERS.length, Math.max(maxUnlocked, order.level + 1));
    setMaxUnlocked(nextMax);
    onSaveState?.({ maxLvl: nextMax });

    if (orderIdx + 1 < POTION_ORDERS.length) {
      setOrderIdx((v) => v + 1);
      setPot({ ...EMPTY_POT });
      setTemp(32);
      setHeater('idle');
      setStatusMsg(
        language === 'id'
          ? `${order.name.id} berhasil diracik! Pesanan berikutnya siap.`
          : `${order.name.en} brewed! Next order ready.`
      );
    } else {
      onGameOver({ score: nextScore, won: true });
    }
  };

  return (
    <div className="w-full max-w-lg flex flex-col gap-3.5">
      {/* Order Level Strip */}
      <div className="flex flex-wrap gap-1.5">
        {POTION_ORDERS.map((o, idx) => {
          const locked = o.level > maxUnlocked;
          return (
            <button
              key={o.level}
              type="button"
              disabled={locked}
              onClick={() => {
                audioEngine.play('tap');
                setOrderIdx(idx);
                setPot({ ...EMPTY_POT });
                setTemp(32);
                setHeater('idle');
                setStatusMsg(null);
              }}
              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-semibold transition-colors ${
                idx === orderIdx
                  ? 'bg-[#4ADE80] text-[#080D18]'
                  : locked
                    ? 'bg-[#111827] text-[#8996A8]/40 cursor-not-allowed'
                    : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
              }`}
            >
              L{o.level}
            </button>
          );
        })}
      </div>

      {/* Order Recipe Card */}
      <div className="rounded-2xl bg-[#111827] border border-white/[0.08] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base font-bold text-[#F5F7FB]">{order.name[language]}</h2>
          <span className="text-xs font-mono-num text-[#4ADE80]">+{order.reward} pts</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          {POTION_INGREDIENTS.map((ing) => {
            const need = order.recipe[ing.id];
            const have = pot[ing.id];
            return (
              <div
                key={ing.id}
                className="rounded-xl bg-[#172338] px-2.5 py-2 flex items-center justify-between gap-1"
              >
                <span className="truncate text-[#8996A8]">{ing.name[language]}</span>
                <span
                  className={`font-mono-num font-bold ${
                    have === need ? 'text-[#4ADE80]' : have > need ? 'text-rose-400' : 'text-[#F5F7FB]'
                  }`}
                >
                  {have}/{need}
                </span>
              </div>
            );
          })}
        </div>

        {/* Temperature Bar */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-xs font-mono-num">
            <span className="text-[#8996A8]">
              {language === 'id' ? 'Target Suhu' : 'Target Temp'}: {order.idealTempMin}–{order.idealTempMax}°C
            </span>
            <span className={inTempBand ? 'text-[#4ADE80] font-bold' : 'text-[#6EB4FF] font-bold'}>
              {temp}°C
            </span>
          </div>
          <div className="relative h-3 rounded-full bg-[#172338] overflow-hidden">
            <div
              className="absolute top-0 bottom-0 bg-[#4ADE80]/25 border-x border-[#4ADE80]/60"
              style={{
                left: `${order.idealTempMin}%`,
                width: `${order.idealTempMax - order.idealTempMin}%`,
              }}
            />
            <div
              className="h-full bg-[#6EB4FF] transition-all duration-200"
              style={{ width: `${temp}%` }}
            />
          </div>
        </div>
      </div>

      {/* Ingredient Tap Buttons */}
      <div className="grid grid-cols-2 gap-2.5">
        {POTION_INGREDIENTS.map((ing) => (
          <button
            key={ing.id}
            type="button"
            onClick={() => addIngredient(ing.id)}
            className="min-h-[48px] rounded-xl bg-[#172338] hover:bg-[#1E2E4A] border border-white/10 px-3.5 py-2 flex items-center justify-between text-xs sm:text-sm font-semibold text-[#F5F7FB]"
          >
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: ing.color }} />
              {ing.name[language]}
            </span>
            <span className="font-mono-num text-[#6EB4FF]">+1</span>
          </button>
        ))}
      </div>

      {/* Heat / Cool / Clear / Serve Controls */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setHeater((h) => (h === 'heat' ? 'idle' : 'heat'))}
          className={`min-h-[44px] rounded-xl text-xs font-semibold border inline-flex items-center justify-center gap-1.5 ${
            heater === 'heat'
              ? 'bg-rose-500/25 border-rose-400 text-rose-200'
              : 'bg-[#172338] border-white/10 text-[#F5F7FB]'
          }`}
        >
          <Flame className="w-4 h-4" />
          {language === 'id' ? 'Panaskan' : 'Heat'}
        </button>
        <button
          type="button"
          onClick={() => setHeater((h) => (h === 'cool' ? 'idle' : 'cool'))}
          className={`min-h-[44px] rounded-xl text-xs font-semibold border inline-flex items-center justify-center gap-1.5 ${
            heater === 'cool'
              ? 'bg-[#6EB4FF]/25 border-[#6EB4FF] text-[#6EB4FF]'
              : 'bg-[#172338] border-white/10 text-[#F5F7FB]'
          }`}
        >
          <Snowflake className="w-4 h-4" />
          {language === 'id' ? 'Dinginkan' : 'Cool'}
        </button>
        <button
          type="button"
          onClick={resetPot}
          className="min-h-[44px] rounded-xl bg-[#172338] border border-white/10 text-xs font-semibold text-[#8996A8] hover:text-[#F5F7FB] inline-flex items-center justify-center gap-1.5"
        >
          <RotateCcw className="w-4 h-4" />
          {language === 'id' ? 'Kosongkan' : 'Clear'}
        </button>
      </div>

      {statusMsg && <p className="text-xs text-[#6EB4FF] text-center">{statusMsg}</p>}

      <button
        type="button"
        onClick={handleServe}
        className="w-full min-h-[48px] rounded-xl bg-[#4ADE80] text-[#080D18] text-sm font-bold hover:bg-[#6ee79c] transition-colors inline-flex items-center justify-center gap-2"
      >
        <FlaskConical className="w-4 h-4" />
        {language === 'id' ? 'Sajikan Ramuan' : 'Serve Potion'}
      </button>
    </div>
  );
};

export default PotionLabGame;
