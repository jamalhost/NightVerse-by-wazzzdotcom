import React, { useCallback, useEffect, useState } from 'react';
import { Delete } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps, Language } from '../../types';
import {
  evaluateWordGuess,
  WORDS_EN_5,
  WORDS_ID_5,
  type LetterState,
} from '../casual/casualLogic';

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
];

function pickWord(lang: Language): string {
  const pool = lang === 'id' ? WORDS_ID_5 : WORDS_EN_5;
  return pool[Math.floor(Math.random() * pool.length)];
}

export const WordGuessGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  onScoreChange,
  onGameOver,
}) => {
  const [deckLang, setDeckLang] = useState<Language>(language);
  const [target, setTarget] = useState(() => pickWord(language));
  const [guesses, setGuesses] = useState<Array<{ word: string; evals: LetterState[] }>>([]);
  const [current, setCurrent] = useState('');
  const [ended, setEnded] = useState(false);

  const switchDeck = (nextLang: Language) => {
    audioEngine.play('tap');
    setDeckLang(nextLang);
    setTarget(pickWord(nextLang));
    setGuesses([]);
    setCurrent('');
    setEnded(false);
    onScoreChange(0);
  };

  const submitWord = useCallback(() => {
    if (isPaused || ended || current.length !== 5) return;
    const evals = evaluateWordGuess(current, target);
    const nextGuesses = [...guesses, { word: current, evals }];
    setGuesses(nextGuesses);
    setCurrent('');

    if (current === target) {
      setEnded(true);
      const score = Math.max(50, (7 - nextGuesses.length) * 35);
      onScoreChange(score);
      onGameOver({ score, won: true });
      return;
    }

    audioEngine.play('tap');
    if (nextGuesses.length >= 6) {
      setEnded(true);
      onGameOver({ score: 15, won: false, metrics: { answer: target } });
    }
  }, [isPaused, ended, current, target, guesses, onScoreChange, onGameOver]);

  const handleKey = useCallback(
    (key: string) => {
      if (isPaused || ended) return;
      if (key === 'ENTER') {
        submitWord();
      } else if (key === 'BACK') {
        setCurrent((c) => c.slice(0, -1));
      } else if (/^[A-Z]$/.test(key) && current.length < 5) {
        audioEngine.play('tap', 1.15);
        setCurrent((c) => c + key);
      }
    },
    [isPaused, ended, current, submitWord]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        handleKey('ENTER');
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleKey('BACK');
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        handleKey(e.key.toUpperCase());
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKey]);

  const keyColors: Record<string, LetterState> = {};
  for (const g of guesses) {
    g.word.split('').forEach((ch, idx) => {
      const st = g.evals[idx];
      const prev = keyColors[ch];
      if (st === 'correct') keyColors[ch] = 'correct';
      else if (st === 'present' && prev !== 'correct') keyColors[ch] = 'present';
      else if (!prev) keyColors[ch] = 'absent';
    });
  }

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-4">
      <div className="w-full flex items-center justify-between">
        <div className="flex gap-1.5">
          {(['id', 'en'] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => switchDeck(l)}
              className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold uppercase ${
                deckLang === l
                  ? 'bg-[#6EB4FF] text-[#080D18]'
                  : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
              }`}
            >
              {l === 'id' ? 'Kata ID' : 'English'}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => switchDeck(deckLang)}
          className="text-xs text-[#6EB4FF] hover:underline"
        >
          {language === 'id' ? 'Kata Baru' : 'New Word'}
        </button>
      </div>

      {/* 6x5 Board */}
      <div className="grid grid-rows-6 gap-1.5 w-64 sm:w-72">
        {Array.from({ length: 6 }, (_, rIdx) => {
          const past = guesses[rIdx];
          const isCurrent = rIdx === guesses.length;
          return (
            <div key={rIdx} className="grid grid-cols-5 gap-1.5">
              {Array.from({ length: 5 }, (_, cIdx) => {
                const ch = past ? past.word[cIdx] : isCurrent ? current[cIdx] ?? '' : '';
                const st = past ? past.evals[cIdx] : null;
                const cls =
                  st === 'correct'
                    ? 'bg-[#4ADE80]/25 border-[#4ADE80] text-[#4ADE80]'
                    : st === 'present'
                      ? 'bg-[#A78BFA]/30 border-[#A78BFA] text-[#E9D5FF]'
                      : st === 'absent'
                        ? 'bg-[#111827] border-white/10 text-[#8996A8]'
                        : 'bg-[#172338] border-white/15 text-[#F5F7FB]';
                return (
                  <div
                    key={cIdx}
                    className={`aspect-square rounded-xl border-2 flex items-center justify-center text-lg font-bold font-mono-num ${cls}`}
                  >
                    {ch}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {ended && guesses[guesses.length - 1]?.word !== target && (
        <p className="text-xs text-[#A78BFA]">
          {language === 'id' ? 'Kata rahasia:' : 'Answer:'} <strong>{target}</strong>
        </p>
      )}

      {/* On-Screen Keyboard */}
      <div className="w-full space-y-1.5">
        {KEYBOARD_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="flex justify-center gap-1">
            {row.map((k) => {
              const st = keyColors[k];
              const bg =
                st === 'correct'
                  ? 'bg-[#4ADE80] text-[#080D18]'
                  : st === 'present'
                    ? 'bg-[#A78BFA] text-[#080D18]'
                    : st === 'absent'
                      ? 'bg-[#0D1526] text-[#8996A8]'
                      : 'bg-[#172338] text-[#F5F7FB]';
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => handleKey(k)}
                  className={`min-h-[44px] ${
                    k === 'ENTER' || k === 'BACK' ? 'px-2.5 text-[11px]' : 'flex-1 max-w-[36px] text-xs'
                  } rounded-lg font-bold flex items-center justify-center border border-white/10 ${bg}`}
                >
                  {k === 'BACK' ? <Delete className="w-4 h-4" /> : k}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WordGuessGame;
