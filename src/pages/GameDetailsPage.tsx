import React from 'react';
import { ArrowLeft, Heart, Play } from 'lucide-react';
import { CATEGORY_LABELS, DIFFICULTY_LABELS, SCORE_UNIT_LABELS, TRANSLATIONS } from '../data/i18n';
import { GAMES_MAP } from '../data/games';
import type { AppRoute, Language, PlayerProgress } from '../types';
import { GameThumbnail } from '../components/GameThumbnail';

interface GameDetailsPageProps {
  gameId: string;
  language: Language;
  progress: PlayerProgress;
  onNavigate: (route: AppRoute) => void;
  onToggleFavorite: (gameId: string) => void;
}

export const GameDetailsPage: React.FC<GameDetailsPageProps> = ({
  gameId,
  language,
  progress,
  onNavigate,
  onToggleFavorite,
}) => {
  const game = GAMES_MAP[gameId];
  const t = TRANSLATIONS[language].details;

  if (!game) {
    return (
      <div className="rounded-2xl bg-[#111827] p-8 text-center space-y-4">
        <p className="text-[#8996A8]">Game not found.</p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'games', category: 'ALL' })}
          className="px-4 py-2 rounded-xl bg-[#6EB4FF] text-[#080D18] text-sm font-semibold"
        >
          {t.back}
        </button>
      </div>
    );
  }

  const stat = progress.perGameStats[game.id];
  const isFav = progress.favorites.includes(game.id);
  const bestText =
    stat?.bestScore != null
      ? `${stat.bestScore} ${SCORE_UNIT_LABELS[game.scoreUnit][language]}`
      : t.noScore;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button
        type="button"
        onClick={() => onNavigate({ page: 'games', category: 'ALL' })}
        className="inline-flex items-center gap-2 min-h-[40px] px-2 -ml-2 text-sm text-[#8996A8] hover:text-[#F5F7FB] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        {t.back}
      </button>

      <div className="rounded-3xl bg-[#111827] border border-white/[0.08] overflow-hidden grid grid-cols-1 md:grid-cols-2 items-stretch">
        <GameThumbnail game={game} className="aspect-[16/10] md:aspect-auto md:h-full w-full" />

        <div className="p-6 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#8996A8]">
              <span className="text-[#6EB4FF] font-medium">
                {CATEGORY_LABELS[game.category][language]}
              </span>
              <span aria-hidden="true">·</span>
              <span>{DIFFICULTY_LABELS[game.difficulty][language]}</span>
              <span aria-hidden="true">·</span>
              <span>
                {game.estimatedMinutes} {t.minutes}
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-[#F5F7FB]">
              {game.title[language]}
            </h1>

            <p className="text-sm text-[#8996A8] leading-relaxed">
              {game.description[language]}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/[0.06]">
            <div>
              <p className="text-xs text-[#8996A8]">{t.bestScore}</p>
              <p className="text-lg font-bold font-mono-num text-[#F5F7FB] mt-0.5">{bestText}</p>
            </div>
            <div>
              <p className="text-xs text-[#8996A8]">{t.playsCount}</p>
              <p className="text-lg font-bold font-mono-num text-[#F5F7FB] mt-0.5">
                {stat?.plays ?? 0}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'play', gameId: game.id })}
              className="flex-1 min-h-[48px] px-6 rounded-xl bg-[#6EB4FF] text-[#080D18] text-sm font-bold hover:bg-[#8AC3FF] transition-colors inline-flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              {t.playNow}
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(game.id)}
              className={`min-h-[48px] px-4 rounded-xl border text-sm font-medium inline-flex items-center gap-2 transition-colors ${
                isFav
                  ? 'bg-[#A78BFA]/15 border-[#A78BFA]/40 text-[#A78BFA]'
                  : 'bg-[#172338] border-white/10 text-[#F5F7FB] hover:bg-[#1E2E49]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
              <span>{isFav ? t.favoriteRemove : t.favoriteAdd}</span>
            </button>
          </div>
        </div>
      </div>

      {/* How To Play */}
      <section className="rounded-2xl bg-[#111827] border border-white/[0.08] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-[#F5F7FB]">{t.howToPlay}</h2>
          <span className="text-xs text-[#8996A8]">
            {t.controls}: <strong className="text-[#F5F7FB] font-medium">{game.controlsHint[language]}</strong>
          </span>
        </div>
        <ol className="space-y-2.5 text-sm text-[#8996A8] list-decimal list-inside leading-relaxed">
          {game.instructions[language].map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </section>
    </div>
  );
};
