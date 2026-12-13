import React, { useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, KeyRound, Minus, Plus } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps } from '../../types';
import { caesarShiftText, CIPHER_CASES } from './cipherData';

export const CipherBreakGame: React.FC<GameComponentProps> = ({
  language,
  isPaused,
  savedState,
  onSaveState,
  onScoreChange,
  onGameOver,
}) => {
  const initialSolved = Array.isArray((savedState as { solvedIds?: string[] })?.solvedIds)
    ? (savedState as { solvedIds: string[] }).solvedIds
    : [];

  const [solvedIds, setSolvedIds] = useState<string[]>(initialSolved);
  const [caseIdx, setCaseIdx] = useState(0);
  const [dialShift, setDialShift] = useState(1);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const activeCase = CIPHER_CASES[caseIdx];
  const encodedText = useMemo(
    () => caesarShiftText(activeCase.plaintext[language], activeCase.shift),
    [activeCase, language]
  );
  const previewText = useMemo(
    () => caesarShiftText(encodedText, -dialShift),
    [encodedText, dialShift]
  );

  const selectCase = (idx: number) => {
    audioEngine.play('tap');
    setCaseIdx(idx);
    setDialShift(1);
    setShowHint(false);
    setFeedback(null);
  };

  const adjustDial = (delta: number) => {
    if (isPaused) return;
    audioEngine.play('tap', 1.05);
    setDialShift((d) => (d + delta + 26) % 26);
    setFeedback(null);
  };

  const handleConfirm = () => {
    if (isPaused) return;
    audioEngine.unlockFromGesture();

    if (previewText === activeCase.plaintext[language]) {
      const gained = showHint ? 90 : 130;
      const nextScore = score + gained;
      setScore(nextScore);
      onScoreChange(nextScore);
      audioEngine.play('score');

      const nextSolved = solvedIds.includes(activeCase.id)
        ? solvedIds
        : [...solvedIds, activeCase.id];
      setSolvedIds(nextSolved);
      onSaveState?.({ solvedIds: nextSolved });

      if (caseIdx + 1 < CIPHER_CASES.length) {
        setFeedback(
          language === 'id'
            ? `Sandi terbongkar: ${previewText}! Lanjut ke kasus berikutnya...`
            : `Cipher broken: ${previewText}! Advancing...`
        );
        setTimeout(() => {
          selectCase(caseIdx + 1);
        }, 700);
      } else {
        onGameOver({ score: nextScore, won: true });
      }
    } else {
      audioEngine.play('lose');
      setFeedback(
        language === 'id'
          ? 'Hasil dekode belum membentuk kata sandi yang bermakna. Putar dial pergeseran lagi.'
          : 'Decoded letters do not match a valid keyword yet. Adjust the shift dial.'
      );
    }
  };

  return (
    <div className="w-full max-w-lg flex flex-col gap-4">
      {/* Case Selector */}
      <div className="flex flex-wrap gap-1.5">
        {CIPHER_CASES.map((c, idx) => {
          const active = idx === caseIdx;
          const solved = solvedIds.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => selectCase(idx)}
              className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                active
                  ? 'bg-[#A78BFA] text-[#080D18]'
                  : 'bg-[#172338] text-[#8996A8] hover:text-[#F5F7FB]'
              }`}
            >
              <span>#{c.level}</span>
              {solved && (
                <CheckCircle2
                  className={`w-3.5 h-3.5 ${active ? 'text-[#080D18]' : 'text-[#4ADE80]'}`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Case Card */}
      <div className="rounded-2xl bg-[#111827] border border-white/[0.08] p-5 space-y-4">
        <div className="space-y-1">
          <h2 className="text-base font-bold text-[#F5F7FB]">{activeCase.title[language]}</h2>
          <p className="text-xs text-[#8996A8] leading-relaxed">{activeCase.brief[language]}</p>
        </div>

        {/* Encrypted vs Decoded Preview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#172338] p-3.5 text-center space-y-1">
            <p className="text-[11px] text-[#8996A8]">
              {language === 'id' ? 'Sandi Terenkripsi' : 'Encrypted Text'}
            </p>
            <p className="text-xl font-mono-num font-bold tracking-[0.22em] text-[#A78BFA]">
              {encodedText}
            </p>
          </div>
          <div className="rounded-xl bg-[#080D18] border border-[#6EB4FF]/30 p-3.5 text-center space-y-1">
            <p className="text-[11px] text-[#8996A8]">
              {language === 'id' ? 'Pratinjau Dekode' : 'Decoded Preview'}
            </p>
            <p className="text-xl font-mono-num font-bold tracking-[0.22em] text-[#6EB4FF]">
              {previewText}
            </p>
          </div>
        </div>

        {/* Shift Dial */}
        <div className="flex items-center justify-between gap-3 rounded-xl bg-[#172338] px-4 py-3">
          <button
            type="button"
            onClick={() => adjustDial(-1)}
            aria-label="Decrease Shift"
            className="min-w-[44px] min-h-[44px] rounded-lg bg-[#111827] border border-white/10 text-[#F5F7FB] flex items-center justify-center hover:border-[#6EB4FF]"
          >
            <Minus className="w-4 h-4" />
          </button>
          <div className="text-center">
            <p className="text-[11px] text-[#8996A8]">
              {language === 'id' ? 'Pergeseran Mundur' : 'Backward Shift'}
            </p>
            <p className="text-lg font-mono-num font-bold text-[#F5F7FB]">−{dialShift}</p>
          </div>
          <button
            type="button"
            onClick={() => adjustDial(1)}
            aria-label="Increase Shift"
            className="min-w-[44px] min-h-[44px] rounded-lg bg-[#111827] border border-white/10 text-[#F5F7FB] flex items-center justify-center hover:border-[#6EB4FF]"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {showHint && (
          <p className="text-xs text-[#4ADE80] bg-[#4ADE80]/10 border border-[#4ADE80]/25 rounded-xl px-3.5 py-2.5">
            {activeCase.hint[language]}
          </p>
        )}

        {feedback && <p className="text-xs text-[#6EB4FF] font-medium">{feedback}</p>}

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              audioEngine.play('hint');
              setShowHint(true);
            }}
            className="min-h-[44px] px-3.5 rounded-xl bg-[#172338] text-xs font-semibold text-[#8996A8] hover:text-[#F5F7FB] inline-flex items-center gap-1.5"
          >
            <HelpCircle className="w-4 h-4" />
            {language === 'id' ? 'Petunjuk' : 'Hint'}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="flex-1 min-h-[44px] rounded-xl bg-[#6EB4FF] text-[#080D18] text-sm font-bold hover:bg-[#8AC3FF] inline-flex items-center justify-center gap-2"
          >
            <KeyRound className="w-4 h-4" />
            {language === 'id' ? 'Buka Sandi' : 'Unlock Message'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CipherBreakGame;
