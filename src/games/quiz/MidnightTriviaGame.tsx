import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Flame, XCircle } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';
import { scoreTriviaAnswer, TRIVIA_LEVELS } from './triviaData';

export const MidnightTriviaGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  savedState,
  onSaveState,
  onScoreChange,
  onGameOver,
}) => {
  const initialCleared = Array.isArray((savedState as { cleared?: number[] })?.cleared)
    ? ((savedState as { cleared: number[] }).cleared)
    : [];

  const [clearedLevels, setClearedLevels] = useState<number[]>(initialCleared);
  const [levelIdx, setLevelIdx] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  const currentLevel = TRIVIA_LEVELS[levelIdx];
  const question = currentLevel.questions[questionIdx];

  const selectLevel = (idx: number) => {
    audioEngine.play('tap');
    setLevelIdx(idx);
    setQuestionIdx(0);
    setSelectedIdx(null);
    setScore(0);
    setStreak(0);
    setCorrectCount(0);
    onScoreChange(0);
  };

  const handleAnswer = (optIdx: number) => {
    if (isPaused || selectedIdx !== null) return;
    audioEngine.unlockFromGesture();
    setSelectedIdx(optIdx);

    const isCorrect = optIdx === question.correctIndex;
    if (isCorrect) {
      const nextStreak = streak + 1;
      const gained = scoreTriviaAnswer(true, nextStreak);
      const nextScore = score + gained;
      setStreak(nextStreak);
      setCorrectCount((c) => c + 1);
      setScore(nextScore);
      onScoreChange(nextScore);
      audioEngine.play('score');
      audioEngine.vibrate(14);
    } else {
      setStreak(0);
      audioEngine.play('lose');
      audioEngine.vibrate([25, 25]);
    }
  };

  const handleNext = () => {
    if (isPaused || selectedIdx === null) return;
    audioEngine.play('tap');

    if (questionIdx + 1 < currentLevel.questions.length) {
      setQuestionIdx((q) => q + 1);
      setSelectedIdx(null);
    } else {
      const won = correctCount >= 3;
      if (won && !clearedLevels.includes(currentLevel.level)) {
        const nextCleared = [...clearedLevels, currentLevel.level];
        setClearedLevels(nextCleared);
        onSaveState?.({ cleared: nextCleared });
      }
      onGameOver({ score, won });
    }
  };

  return (
    <div className="w-full max-w-xl flex flex-col gap-4">
      {/* Level Selector */}
      <div className="flex flex-wrap items-center gap-1.5">
        {TRIVIA_LEVELS.map((lvl, idx) => {
          const active = idx === levelIdx;
          const cleared = clearedLevels.includes(lvl.level);
          return (
            <button
              key={lvl.level}
              type="button"
              onClick={() => selectLevel(idx)}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
                active
                  ? 'bg-[#A78BFA] text-[#080D18]'
                  : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
              }`}
            >
              <span>Lv {lvl.level}</span>
              {cleared && (
                <CheckCircle2
                  className={`w-3.5 h-3.5 ${active ? 'text-[#080D18]' : 'text-[#4ADE80]'}`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Topic + Stats Bar */}
      <div className="flex items-center justify-between gap-2 rounded-xl bg-[#111827] border border-white/[0.08] px-4 py-2.5 text-xs">
        <span className="font-semibold text-[#F5F7FB] truncate">{currentLevel.title[language]}</span>
        <div className="flex items-center gap-3 font-mono-num shrink-0">
          <span className="text-[#8996A8]">
            {questionIdx + 1}/{currentLevel.questions.length}
          </span>
          <span className="inline-flex items-center gap-1 text-[#4ADE80]">
            <Flame className="w-3.5 h-3.5" />
            {streak}x
          </span>
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-2xl bg-[#111827] border border-white/[0.08] p-5 space-y-4">
        <h2 className="text-base sm:text-lg font-semibold text-[#F5F7FB] leading-snug">
          {question.prompt[language]}
        </h2>

        <div className="grid grid-cols-1 gap-2.5">
          {question.options[language].map((opt, idx) => {
            const answered = selectedIdx !== null;
            const isChosen = selectedIdx === idx;
            const isCorrectOpt = idx === question.correctIndex;

            let btnStyle =
              'bg-[#172338] border-white/[0.07] text-[#F5F7FB] hover:border-[#6EB4FF]/60';
            if (answered) {
              if (isCorrectOpt) {
                btnStyle = 'bg-[#4ADE80]/20 border-[#4ADE80] text-[#F5F7FB]';
              } else if (isChosen) {
                btnStyle = 'bg-rose-500/20 border-rose-400 text-[#F5F7FB]';
              } else {
                btnStyle = 'bg-[#172338]/60 border-white/[0.04] text-[#8996A8]';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={answered || isPaused}
                onClick={() => handleAnswer(idx)}
                className={`min-h-[48px] w-full rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors flex items-center justify-between gap-3 ${btnStyle}`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="w-6 h-6 rounded-md bg-white/5 text-xs font-mono-num flex items-center justify-center shrink-0 text-[#8996A8]">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="break-words">{opt}</span>
                </span>
                {answered && isCorrectOpt && (
                  <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />
                )}
                {answered && isChosen && !isCorrectOpt && (
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation + Next Button */}
        {selectedIdx !== null && (
          <div className="pt-2 space-y-3 border-t border-white/[0.07]">
            <p className="text-xs sm:text-sm text-[#8996A8] leading-relaxed">
              {question.fact[language]}
            </p>
            <button
              type="button"
              onClick={handleNext}
              className="w-full min-h-[44px] rounded-xl bg-[#6EB4FF] text-[#080D18] text-sm font-bold hover:bg-[#8AC3FF] transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>
                {questionIdx + 1 < currentLevel.questions.length
                  ? language === 'id'
                    ? 'Pertanyaan Berikutnya'
                    : 'Next Question'
                  : language === 'id'
                    ? 'Selesaikan Level'
                    : 'Finish Level'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MidnightTriviaGame;
