import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Zap } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';

type Phase = 'idle' | 'waiting' | 'ready' | 'early' | 'result';

export const ReactionTestGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  onScoreChange,
  onGameOver,
}) => {
  const [phase, setPhase] = useState<Phase>('idle');
  const [reactionMs, setReactionMs] = useState<number | null>(null);
  const [history, setHistory] = useState<number[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startTimeRef = useRef<number>(0);

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  const startRound = useCallback(() => {
    clearTimer();
    setPhase('waiting');
    setReactionMs(null);
    const delay = 1400 + Math.floor(Math.random() * 2600);
    timerRef.current = setTimeout(() => {
      startTimeRef.current = performance.now();
      setPhase('ready');
      audioEngine.play('chime', 1.2);
    }, delay);
  }, []);

  const handlePadAction = useCallback(() => {
    if (isPaused) return;

    if (phase === 'idle' || phase === 'early' || phase === 'result') {
      audioEngine.play('tap');
      startRound();
      return;
    }

    if (phase === 'waiting') {
      clearTimer();
      audioEngine.play('lose');
      setPhase('early');
      return;
    }

    if (phase === 'ready') {
      const elapsed = Math.max(80, Math.round(performance.now() - startTimeRef.current));
      audioEngine.play('score');
      audioEngine.vibrate(18);
      setReactionMs(elapsed);
      setPhase('result');

      const nextHist = [...history, elapsed];
      setHistory(nextHist);
      const best = Math.min(...nextHist);
      onScoreChange(best);

      if (nextHist.length >= 3) {
        const avg = Math.round(nextHist.reduce((a, b) => a + b, 0) / nextHist.length);
        onGameOver({ score: best, won: best <= 450, metrics: { avg } });
      }
    }
  }, [isPaused, phase, startRound, history, onScoreChange, onGameOver]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ') {
        e.preventDefault();
        handlePadAction();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handlePadAction]);

  const bgClass =
    phase === 'ready'
      ? 'bg-[#4ADE80] text-[#080D18] border-[#4ADE80]'
      : phase === 'waiting'
        ? 'bg-[#A78BFA]/20 text-[#F5F7FB] border-[#A78BFA]/50'
        : phase === 'early'
          ? 'bg-rose-500/20 text-rose-200 border-rose-400/50'
          : 'bg-[#172338] text-[#F5F7FB] border-white/10';

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-4">
      <div className="w-full flex items-center justify-between text-xs text-[#8996A8] font-mono-num">
        <span>
          {language === 'id' ? 'Ronde' : 'Round'} {Math.min(history.length + 1, 3)} / 3
        </span>
        <span>
          {history.length > 0
            ? `${language === 'id' ? 'Terbaik' : 'Best'}: ${Math.min(...history)} ms`
            : '—'}
        </span>
      </div>

      <button
        type="button"
        onClick={handlePadAction}
        className={`w-full aspect-[4/3] rounded-3xl border-2 p-6 flex flex-col items-center justify-center gap-3 text-center transition-colors ${bgClass}`}
      >
        <Zap className="w-10 h-10" />
        {phase === 'idle' && (
          <>
            <p className="text-xl font-bold">
              {language === 'id' ? 'Ketuk untuk Mulai' : 'Tap to Start'}
            </p>
            <p className="text-xs opacity-80">
              {language === 'id'
                ? 'Uji 3 ronde. Ketuk secepat mungkin saat panel berubah hijau.'
                : '3 rounds. Tap immediately when the panel turns green.'}
            </p>
          </>
        )}
        {phase === 'waiting' && (
          <>
            <p className="text-xl font-bold">
              {language === 'id' ? 'Tunggu Hijau...' : 'Wait for Green...'}
            </p>
            <p className="text-xs opacity-80">
              {language === 'id' ? 'Jangan ketuk dulu!' : 'Hold steady!'}
            </p>
          </>
        )}
        {phase === 'ready' && (
          <p className="text-3xl font-extrabold">
            {language === 'id' ? 'KETUK SEKARANG!' : 'TAP NOW!'}
          </p>
        )}
        {phase === 'early' && (
          <>
            <p className="text-xl font-bold">
              {language === 'id' ? 'Terlalu Cepat!' : 'Too Early!'}
            </p>
            <p className="text-xs opacity-80">
              {language === 'id' ? 'Ketuk untuk ulangi ronde ini' : 'Tap to retry this round'}
            </p>
          </>
        )}
        {phase === 'result' && (
          <>
            <p className="text-4xl font-extrabold font-mono-num text-[#6EB4FF]">{reactionMs} ms</p>
            <p className="text-xs text-[#8996A8]">
              {history.length < 3
                ? language === 'id'
                  ? 'Ketuk untuk ronde berikutnya'
                  : 'Tap for next round'
                : language === 'id'
                  ? 'Selesai!'
                  : 'Complete!'}
            </p>
          </>
        )}
      </button>
    </div>
  );
};

export default ReactionTestGame;
