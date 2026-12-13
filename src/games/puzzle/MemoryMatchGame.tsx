import React, { useEffect, useState } from 'react';
import {
  Anchor,
  Compass,
  Feather,
  Flame,
  KeyRound,
  Moon,
  Mountain,
  Music,
  Sparkles,
  Sun,
} from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';

type Difficulty = 'easy' | 'medium' | 'hard';

const ICONS = [Moon, Sparkles, Compass, Anchor, Feather, Flame, KeyRound, Music, Mountain, Sun];

interface CardItem {
  uid: number;
  pairId: number;
  flipped: boolean;
  matched: boolean;
}

function createDeck(diff: Difficulty): CardItem[] {
  const pairs = diff === 'easy' ? 6 : diff === 'medium' ? 8 : 10;
  const ids = Array.from({ length: pairs }, (_, i) => i);
  const doubled = [...ids, ...ids];
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled.map((pairId, uid) => ({
    uid,
    pairId,
    flipped: false,
    matched: false,
  }));
}

export const MemoryMatchGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  onScoreChange,
  onGameOver,
}) => {
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [cards, setCards] = useState<CardItem[]>(() => createDeck('medium'));
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [isPaused]);

  const startDifficulty = (diff: Difficulty) => {
    audioEngine.play('tap');
    setDifficulty(diff);
    setCards(createDeck(diff));
    setSelected([]);
    setMoves(0);
    setSeconds(0);
    setLocked(false);
    onScoreChange(0);
  };

  const handleCardTap = (idx: number) => {
    if (isPaused || locked) return;
    const target = cards[idx];
    if (!target || target.flipped || target.matched) return;

    audioEngine.play('tap', 1.1);
    const nextCards = cards.map((c, i) => (i === idx ? { ...c, flipped: true } : c));
    const nextSel = [...selected, idx];
    setCards(nextCards);
    setSelected(nextSel);

    if (nextSel.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const [a, b] = nextSel;
      if (nextCards[a].pairId === nextCards[b].pairId) {
        audioEngine.play('score');
        audioEngine.vibrate(12);
        const matchedDeck = nextCards.map((c, i) =>
          i === a || i === b ? { ...c, matched: true } : c
        );
        setCards(matchedDeck);
        setSelected([]);
        const matchedPairs = matchedDeck.filter((c) => c.matched).length / 2;
        const liveScore = matchedPairs * 25;
        onScoreChange(liveScore);

        if (matchedDeck.every((c) => c.matched)) {
          const finalScore = Math.max(100, matchedPairs * 40 - nextMoves * 4 - seconds);
          onScoreChange(finalScore);
          onGameOver({ score: finalScore, won: true });
        }
      } else {
        setLocked(true);
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) => (i === a || i === b ? { ...c, flipped: false } : c))
          );
          setSelected([]);
          setLocked(false);
        }, 620);
      }
    }
  };

  const colsClass = difficulty === 'hard' ? 'grid-cols-5' : 'grid-cols-4';

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-4">
      <div className="w-full flex items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(
            [
              { id: 'easy', label: language === 'id' ? 'Mudah 4x3' : 'Easy 4x3' },
              { id: 'medium', label: language === 'id' ? 'Sedang 4x4' : 'Medium 4x4' },
              { id: 'hard', label: language === 'id' ? 'Sulit 5x4' : 'Hard 5x4' },
            ] as const
          ).map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => startDifficulty(d.id)}
              className={`min-h-[36px] px-2.5 rounded-lg text-xs font-semibold transition-colors ${
                difficulty === d.id
                  ? 'bg-[#6EB4FF] text-[#080D18]'
                  : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
        <div className="text-xs text-[#8996A8] font-mono-num">
          {moves} {language === 'id' ? 'langkah' : 'moves'} · {seconds}s
        </div>
      </div>

      <div className={`w-full grid ${colsClass} gap-2.5`}>
        {cards.map((card, idx) => {
          const Icon = ICONS[card.pairId % ICONS.length];
          const revealed = card.flipped || card.matched;
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardTap(idx)}
              aria-label={`Card ${idx + 1}${revealed ? ` revealed` : ''}`}
              className={`aspect-square rounded-2xl border flex items-center justify-center transition-transform duration-150 ${
                card.matched
                  ? 'bg-[#4ADE80]/15 border-[#4ADE80]/50 text-[#4ADE80]'
                  : revealed
                    ? 'bg-[#172338] border-[#6EB4FF] text-[#6EB4FF] scale-[1.02]'
                    : 'bg-[#111827] border-white/10 text-[#8996A8] hover:border-[#6EB4FF]/40'
              }`}
            >
              {revealed ? <Icon className="w-6 h-6" /> : <span className="text-sm font-bold">✦</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MemoryMatchGame;
