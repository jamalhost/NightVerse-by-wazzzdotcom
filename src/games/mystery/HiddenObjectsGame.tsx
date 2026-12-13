import React, { useEffect, useState } from 'react';
import { Lightbulb } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';

interface AtticTarget {
  id: string;
  label: { id: string; en: string };
  xPct: number;
  yPct: number;
  radiusPct: number;
}

const ATTIC_TARGETS: AtticTarget[] = [
  { id: 'globe', label: { id: 'Globe Antik', en: 'Antique Globe' }, xPct: 11, yPct: 72, radiusPct: 9 },
  { id: 'starmap', label: { id: 'Peta Bintang', en: 'Star Map' }, xPct: 31, yPct: 34, radiusPct: 8 },
  { id: 'glasses', label: { id: 'Kacamata', en: 'Eyeglasses' }, xPct: 34, yPct: 61, radiusPct: 6 },
  { id: 'quill', label: { id: 'Pena Bulu', en: 'Feather Quill' }, xPct: 44, yPct: 53, radiusPct: 6 },
  { id: 'mug', label: { id: 'Cangkir Hangat', en: 'Steaming Mug' }, xPct: 50, yPct: 57, radiusPct: 5.5 },
  { id: 'fern', label: { id: 'Tanaman Pakis', en: 'Potted Fern' }, xPct: 61, yPct: 60, radiusPct: 7.5 },
  { id: 'moon', label: { id: 'Bulan Sabit', en: 'Crescent Moon' }, xPct: 75, yPct: 31, radiusPct: 6 },
  { id: 'telescope', label: { id: 'Teleskop', en: 'Telescope' }, xPct: 88, yPct: 23, radiusPct: 7 },
  { id: 'candle', label: { id: 'Lilin Menyala', en: 'Lit Candle' }, xPct: 88, yPct: 51, radiusPct: 6 },
  { id: 'trunk', label: { id: 'Peti Kayu', en: 'Wooden Trunk' }, xPct: 86, yPct: 83, radiusPct: 9 },
];

export const HiddenObjectsGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  onScoreChange,
  onGameOver,
}) => {
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(90);
  const [hintTarget, setHintTarget] = useState<string | null>(null);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    if (isPaused || ended) return;
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setEnded(true);
          onGameOver({ score: foundIds.length * 20, won: false });
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isPaused, ended, foundIds.length, onGameOver]);

  const handleSceneTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isPaused || ended) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;

    const hit = ATTIC_TARGETS.find(
      (item) =>
        !foundIds.includes(item.id) &&
        Math.hypot(xPct - item.xPct, yPct - item.yPct) <= item.radiusPct
    );

    if (hit) {
      const nextFound = [...foundIds, hit.id];
      setFoundIds(nextFound);
      setHintTarget(null);
      audioEngine.play('score');
      audioEngine.vibrate(12);
      const live = nextFound.length * 25;
      onScoreChange(live);

      if (nextFound.length === ATTIC_TARGETS.length) {
        setEnded(true);
        const finalScore = Math.max(120, nextFound.length * 25 + timeLeft * 2 - hintsUsed * 15);
        onScoreChange(finalScore);
        onGameOver({ score: finalScore, won: true });
      }
    } else {
      audioEngine.play('tap', 0.7);
      setTimeLeft((t) => Math.max(1, t - 3));
    }
  };

  const triggerHint = () => {
    if (isPaused || ended) return;
    const remaining = ATTIC_TARGETS.filter((item) => !foundIds.includes(item.id));
    if (remaining.length === 0) return;
    const pick = remaining[0];
    setHintTarget(pick.id);
    setHintsUsed((h) => h + 1);
    audioEngine.play('hint');
  };

  const hintedItem = ATTIC_TARGETS.find((i) => i.id === hintTarget);

  return (
    <div className="w-full max-w-2xl flex flex-col gap-3">
      <div className="flex items-center justify-between text-xs text-[#8996A8]">
        <span className="font-mono-num">
          {foundIds.length} / {ATTIC_TARGETS.length} {language === 'id' ? 'ditemukan' : 'found'}
        </span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={triggerHint}
            className="inline-flex items-center gap-1 text-[#A78BFA] hover:underline font-medium"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            {language === 'id' ? 'Petunjuk' : 'Hint'}
          </button>
          <span className="font-mono-num text-[#6EB4FF]">{timeLeft}s</span>
        </div>
      </div>

      {/* Illustrated Scene */}
      <button
        type="button"
        aria-label={language === 'id' ? 'Gambar ruang loteng misteri' : 'Midnight attic hidden object scene'}
        onClick={handleSceneTap}
        className="relative block w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 cursor-crosshair bg-[#0D1526] text-left"
      >
        <img
          src="/src/assets/images/hidden_objects_attic_1797177355383.jpg"
          alt="Midnight Attic Study"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover select-none pointer-events-none"
        />

        {/* Found markers */}
        {ATTIC_TARGETS.filter((item) => foundIds.includes(item.id)).map((item) => (
          <div
            key={item.id}
            style={{ left: `${item.xPct}%`, top: `${item.yPct}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 border-[#4ADE80] bg-[#4ADE80]/25 pointer-events-none flex items-center justify-center text-xs font-bold text-[#4ADE80]"
          >
            ✓
          </div>
        ))}

        {/* Hint pulse ring */}
        {hintedItem && !foundIds.includes(hintedItem.id) && (
          <div
            style={{ left: `${hintedItem.xPct}%`, top: `${hintedItem.yPct}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full border-2 border-[#6EB4FF] bg-[#6EB4FF]/20 pointer-events-none animate-ping"
          />
        )}
      </button>

      {/* Object Checklist */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {ATTIC_TARGETS.map((item) => {
          const found = foundIds.includes(item.id);
          return (
            <div
              key={item.id}
              className={`rounded-xl px-2.5 py-2 text-xs text-center border transition-colors ${
                found
                  ? 'bg-[#4ADE80]/15 border-[#4ADE80]/40 text-[#4ADE80] line-through'
                  : 'bg-[#172338] border-white/10 text-[#F5F7FB]'
              }`}
            >
              {item.label[language]}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HiddenObjectsGame;
