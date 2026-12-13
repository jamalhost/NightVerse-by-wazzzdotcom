import React, { useState } from 'react';
import { Lightbulb } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';

export const NumberGuessGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  onScoreChange,
  onGameOver,
}) => {
  const [maxRange, setMaxRange] = useState<50 | 100 | 500>(100);
  const [target, setTarget] = useState(() => 1 + Math.floor(Math.random() * 100));
  const [input, setInput] = useState('');
  const [attempts, setAttempts] = useState<Array<{ guess: number; hint: string }>>([]);
  const [extraHint, setExtraHint] = useState<string | null>(null);
  const maxAttempts = maxRange === 50 ? 7 : maxRange === 100 ? 8 : 10;

  const startRange = (nextMax: 50 | 100 | 500) => {
    audioEngine.play('tap');
    setMaxRange(nextMax);
    setTarget(1 + Math.floor(Math.random() * nextMax));
    setInput('');
    setAttempts([]);
    setExtraHint(null);
    onScoreChange(0);
  };

  const submitGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (isPaused) return;
    const val = Number(input);
    if (!Number.isInteger(val) || val < 1 || val > maxRange) return;

    setInput('');
    if (val === target) {
      const score = Math.max(40, (maxAttempts - attempts.length) * 25 + (maxRange === 500 ? 60 : maxRange === 100 ? 25 : 0));
      onScoreChange(score);
      onGameOver({ score, won: true });
      return;
    }

    audioEngine.play('tap');
    const diff = Math.abs(val - target);
    const dirText =
      val < target
        ? language === 'id'
          ? 'Terlalu kecil'
          : 'Too low'
        : language === 'id'
          ? 'Terlalu besar'
          : 'Too high';
    const tempText =
      diff <= 5
        ? language === 'id'
          ? 'Sangat dekat!'
          : 'Very warm!'
        : diff <= 15
          ? language === 'id'
            ? 'Dekat'
            : 'Warm'
          : language === 'id'
            ? 'Jauh'
            : 'Cold';

    const nextAttempts = [{ guess: val, hint: `${dirText} · ${tempText}` }, ...attempts];
    setAttempts(nextAttempts);

    if (nextAttempts.length >= maxAttempts) {
      onGameOver({ score: 10, won: false });
    }
  };

  const revealHint = () => {
    audioEngine.play('hint');
    const parity = target % 2 === 0 ? (language === 'id' ? 'Genap' : 'Even') : language === 'id' ? 'Ganjil' : 'Odd';
    const low = Math.max(1, target - 12);
    const high = Math.min(maxRange, target + 12);
    setExtraHint(
      language === 'id'
        ? `Angka ${parity}, berada di antara ${low} dan ${high}.`
        : `${parity} number, located between ${low} and ${high}.`
    );
  };

  return (
    <div className="w-full max-w-md rounded-3xl bg-[#111827] border border-white/10 p-5 space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {([50, 100, 500] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => startRange(r)}
              className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold font-mono-num ${
                maxRange === r
                  ? 'bg-[#6EB4FF] text-[#080D18]'
                  : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
              }`}
            >
              1–{r}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono-num text-[#8996A8]">
          {attempts.length} / {maxAttempts}
        </span>
      </div>

      <form onSubmit={submitGuess} className="flex gap-2">
        <label htmlFor="num-guess-input" className="sr-only">
          Guess number
        </label>
        <input
          id="num-guess-input"
          type="number"
          min={1}
          max={maxRange}
          required
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`1 – ${maxRange}`}
          className="flex-1 min-h-[48px] rounded-xl bg-[#172338] border border-white/10 px-4 text-lg font-mono-num text-[#F5F7FB] focus:outline-none focus:border-[#6EB4FF]"
        />
        <button
          type="submit"
          className="min-h-[48px] px-5 rounded-xl bg-[#6EB4FF] text-[#080D18] text-sm font-bold hover:bg-[#8AC3FF]"
        >
          {language === 'id' ? 'Tebak' : 'Guess'}
        </button>
      </form>

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={revealHint}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A78BFA] hover:underline min-h-[36px]"
        >
          <Lightbulb className="w-3.5 h-3.5" />
          {language === 'id' ? 'Minta Petunjuk' : 'Reveal Hint'}
        </button>
        {extraHint && <span className="text-xs text-[#4ADE80]">{extraHint}</span>}
      </div>

      <div className="space-y-2 max-h-56 overflow-y-auto">
        {attempts.length === 0 ? (
          <p className="text-xs text-[#8996A8] text-center py-6">
            {language === 'id'
              ? `Pilih angka antara 1 hingga ${maxRange} untuk memulai.`
              : `Enter a number between 1 and ${maxRange} to start.`}
          </p>
        ) : (
          attempts.map((a, i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded-xl bg-[#172338] px-4 py-2.5 text-sm"
            >
              <span className="font-mono-num font-bold text-[#F5F7FB]">{a.guess}</span>
              <span className="text-xs text-[#8996A8]">{a.hint}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NumberGuessGame;
