import React from 'react';
import { Heart, Play } from 'lucide-react';
import { CATEGORY_LABELS, DIFFICULTY_LABELS, SCORE_UNIT_LABELS, TRANSLATIONS } from '../data/i18n';
import type { GameDefinition, Language, PerGameStat } from '../types';
import { GameThumbnail } from './GameThumbnail';

interface GameCardProps {
  game: GameDefinition;
  language: Language;
  stat?: PerGameStat;
  isFavorite: boolean;
  onOpenDetails: (gameId: string) => void;
  onPlayNow: (gameId: string) => void;
  onToggleFavorite: (gameId: string) => void;
}

export const GameCard: React.FC<GameCardProps> = ({
  game,
  language,
  stat,
  isFavorite,
  onOpenDetails,
  onPlayNow,
  onToggleFavorite,
}) => {
  const bestLabel =
    stat?.bestScore != null
      ? `${stat.bestScore} ${SCORE_UNIT_LABELS[game.scoreUnit][language]}`
      : null;

  return (
    <article className="group rounded-2xl bg-[#172338] border border-white/[0.07] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5">
      <button
        type="button"
        onClick={() => onOpenDetails(game.id)}
        className="text-left focus-visible:outline-2 focus-visible:outline-[#6EB4FF] w-full"
        aria-label={`${game.title[language]} — ${CATEGORY_LABELS[game.category][language]}`}
      >
        <GameThumbnail game={game} className="aspect-[16/10] w-full" />
      </button>

      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-start justify-between gap-2">
            <button
              type="button"
              onClick={() => onOpenDetails(game.id)}
              className="text-left text-base font-semibold text-[#F5F7FB] hover:text-[#6EB4FF] transition-colors leading-snug"
            >
              {game.title[language]}
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(game.id)}
              aria-label={
                isFavorite
                  ? `${language === 'id' ? 'Hapus favorit' : 'Remove favorite'} ${game.title[language]}`
                  : `${language === 'id' ? 'Tambah favorit' : 'Add favorite'} ${game.title[language]}`
              }
              className="min-w-[36px] min-h-[36px] -mt-1 -mr-1 flex items-center justify-center rounded-lg text-[#8996A8] hover:text-[#F5F7FB] hover:bg-white/5 transition-colors shrink-0"
            >
              <Heart
                className={`w-4 h-4 ${isFavorite ? 'fill-[#A78BFA] text-[#A78BFA]' : ''}`}
              />
            </button>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-[#8996A8] tabular-nums">
            <span>{CATEGORY_LABELS[game.category][language]}</span>
            <span aria-hidden="true">·</span>
            <span>{DIFFICULTY_LABELS[game.difficulty][language]}</span>
            {game.status === 'new' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#4ADE80] font-medium">
                  {TRANSLATIONS[language].library.newLabel}
                </span>
              </>
            )}
            {bestLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#6EB4FF] font-mono-num">{bestLabel}</span>
              </>
            )}
          </div>

          <p className="mt-2 text-xs text-[#8996A8] leading-relaxed line-clamp-2">
            {game.description[language]}
          </p>
        </div>

        <div className="pt-1 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onOpenDetails(game.id)}
            className="text-xs font-medium text-[#8996A8] hover:text-[#F5F7FB] transition-colors min-h-[40px] px-2 -ml-2"
          >
            {language === 'id' ? 'Detail' : 'Details'}
          </button>
          <button
            type="button"
            onClick={() => onPlayNow(game.id)}
            className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl bg-[#6EB4FF]/15 text-[#6EB4FF] hover:bg-[#6EB4FF] hover:text-[#080D18] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            {language === 'id' ? 'Main' : 'Play'}
          </button>
        </div>
      </div>
    </article>
  );
};
