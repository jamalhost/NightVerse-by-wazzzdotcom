import React, { useEffect, useState } from 'react';
import {
  Anchor,
  Compass,
  Crown,
  Feather,
  Flame,
  KeyRound,
  Moon,
  Mountain,
  Music,
  Shield,
  Sparkles,
  Sun,
} from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';

type Difficulty = 'lv1' | 'lv2' | 'lv3' | 'lv4';

const ICONS = [
  Moon,
  Sparkles,
  Compass,
  Anchor,
  Feather,
  Flame,
  KeyRound,
  Music,
  Mountain,
  Sun,
  Crown,
  Shield,
];

interface CardItem {
  uid: number;
  pairId: number;
  flipped: boolean;
  matched: boolean;
}

function createDeck(diff: Difficulty): CardItem[] {
  const pairs = diff === 'lv1' ? 6 : diff === 'lv2' ? 8 : diff === 'lv3' ? 10 : 12;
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
  const [difficulty, setDifficulty] = useState<Difficulty>('lv2');
  const [cards, setCards] = useState<CardItem[]>(() => createDeck('lv2'));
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
          const finalScore = Math.max(100, matchedPairs * 45 - nextMoves * 4 - seconds);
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

  const colsClass = difficulty === 'lv4' ? 'grid-cols-6' : difficulty === 'lv3' ? 'grid-cols-5' : 'grid-cols-4';

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-4">
      <div className="w-full flex items-center justify-between gap-2 flex-wrap">
        <div className="flex gap-1.5">
          {(
            [
              { id: 'lv1', label: 'L1 · 4×3' },
              { id: 'lv2', label: 'L2 · 4×4' },
              { id: 'lv3', label: 'L3 · 5×4' },
              { id: 'lv4', label: 'L4 · 6×4' },
            ] as const
          ).map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => startDifficulty(d.id)}
              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-semibold transition-colors ${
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

      <div className={`w-full grid ${colsClass} gap-2`}>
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
              {revealed ? <Icon className="w-5 h-5 sm:w-6 sm:h-6" /> : <span className="text-sm font-bold">✦</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MemoryMatchGame;
