import React, { useEffect, useState } from 'react';
import { CalendarCheck, ChevronRight, Clock, Flame, Play, Sparkles } from 'lucide-react';
import { CATEGORY_LABELS, TRANSLATIONS, tGreeting } from '../data/i18n';
import { GAMES_CATALOG, GAMES_MAP } from '../data/games';
import type {
  AppRoute,
  GameCategory,
  Language,
  PlayerProfile,
  PlayerProgress,
  PlayerSettings,
} from '../types';
import {
  getDailyChallengeForDate,
  getLevelProgress,
  getLocalDateKey,
  getNightRank,
} from '../utils/progression';
import { GameCard } from '../components/GameCard';
import { AvatarArt } from '../components/AvatarArt';

interface HomePageProps {
  language: Language;
  profile: PlayerProfile;
  progress: PlayerProgress;
  settings: PlayerSettings;
  onNavigate: (route: AppRoute) => void;
  onQuickPlay: (category?: GameCategory | 'ALL') => void;
  onToggleFavorite: (gameId: string) => void;
}

const CATEGORIES_ORDER: GameCategory[] = [
  'ARCADE',
  'PUZZLE',
  'ADVENTURE',
  'MYSTERY',
  'SIMULATION',
  'RELAXING',
  'QUIZ',
  'CASUAL',
];

export const HomePage: React.FC<HomePageProps> = ({
  language,
  profile,
  progress,
  settings,
  onNavigate,
  onQuickPlay,
  onToggleFavorite,
}) => {
  const [now, setNow] = useState(() => new Date());
  const [quickCat, setQuickCat] = useState<GameCategory | 'ALL'>(settings.quickPlayCategory);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [showUpdates, setShowUpdates] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);

  const t = TRANSLATIONS[language];
  const levelInfo = getLevelProgress(progress.xp);
  const nightRank = getNightRank(levelInfo.level)[language];
  const streakDays = progress.streak?.currentDays ?? 0;
  const dateKey = getLocalDateKey(now);
  const daily = getDailyChallengeForDate(dateKey);
  const dailyCompleted = progress.dailyChallenge.completedDates.includes(dateKey);
  const dailyGame = GAMES_MAP[daily.gameId];

  const formattedTime = now.toLocaleTimeString(language === 'id' ? 'id-ID' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const featuredGames = GAMES_CATALOG.filter((g) => g.status === 'featured').slice(0, 6);
  const recentGames = progress.recentlyPlayed
    .map((id) => GAMES_MAP[id])
    .filter(Boolean)
    .slice(0, 4);
  const favoriteGames = progress.favorites
    .map((id) => GAMES_MAP[id])
    .filter(Boolean)
    .slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Hero Banner with Greeting, Local Time, Level Progress & Quick Play */}
      <section className="relative rounded-3xl overflow-hidden bg-[#111827] border border-white/[0.08]">
        {!heroImgFailed && (
          <img
            src="/src/assets/images/hero_midnight_arcade_1797177355083.jpg"
            alt="Midnight gaming window"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-[#080D18]/95 via-[#080D18]/88 to-[#080D18]/55" />

        <div className="relative p-5 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl space-y-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'profile' })}
                aria-label={t.nav.profile}
                className="shrink-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-[#6EB4FF]"
              >
                <AvatarArt avatarId={profile.avatarId} className="w-11 h-11" />
              </button>
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#8996A8] tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#6EB4FF]" />
                    <span className="font-mono-num">{formattedTime}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {t.home.levelLabel} {levelInfo.level} ({nightRank})
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#4ADE80]">
                    <Flame className="w-3.5 h-3.5" />
                    <span className="font-mono-num">
                      {t.home.streakLabel} {streakDays} {t.home.daysUnit}
                    </span>
                  </span>
                </div>
                <h1 className="text-xl md:text-3xl font-bold text-[#F5F7FB] text-balance">
                  {tGreeting(language, now.getHours())}, {profile.username}
                </h1>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#8996A8] leading-relaxed">
              {t.home.subtitle}
            </p>

            {/* Level XP Bar */}
            <div className="max-w-sm space-y-1.5">
              <div className="flex items-center justify-between text-xs text-[#8996A8] tabular-nums">
                <span className="font-mono-num text-[#F5F7FB] font-medium">
                  {progress.xp} XP
                </span>
                <span>
                  {levelInfo.xpNeededForNext} {t.home.xpToNext}
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#172338] overflow-hidden">
                <div
                  className="h-full bg-[#6EB4FF] transition-all duration-300"
                  style={{ width: `${levelInfo.percent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Quick Play & Daily Challenge Compact Stack */}
          <div className="w-full lg:w-[380px] rounded-2xl bg-[#111827]/90 border border-white/[0.08] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[#F5F7FB] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#6EB4FF]" />
                {t.home.quickPlayTitle}
              </h2>
              <span className="text-xs text-[#8996A8]">{GAMES_CATALOG.length} {t.library.gamesCount}</span>
            </div>
            <p className="text-xs text-[#8996A8]">{t.home.quickPlayDesc}</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <label className="sr-only" htmlFor="quick-cat-select">
                {t.details.category}
              </label>
              <select
                id="quick-cat-select"
                value={quickCat}
                onChange={(e) => setQuickCat(e.target.value as GameCategory | 'ALL')}
                className="flex-1 min-h-[44px] rounded-xl bg-[#172338] border border-white/10 px-3 text-xs text-[#F5F7FB] focus:outline-none focus:border-[#6EB4FF]"
              >
                <option value="ALL">{t.home.allCategories}</option>
                {CATEGORIES_ORDER.map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_LABELS[cat][language]}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => onQuickPlay(quickCat)}
                className="min-h-[44px] px-4 rounded-xl bg-[#6EB4FF] text-[#080D18] text-sm font-semibold hover:bg-[#8AC3FF] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                {t.home.quickPlayBtn}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Challenge Banner */}
      <section className="rounded-2xl bg-[#111827] border border-white/[0.08] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-[#8996A8]">
            <CalendarCheck
              className={`w-4 h-4 ${dailyCompleted ? 'text-[#4ADE80]' : 'text-[#A78BFA]'}`}
            />
            <span className="font-medium text-[#F5F7FB]">{t.home.dailyTitle}</span>
            <span aria-hidden="true">·</span>
            <span className={dailyCompleted ? 'text-[#4ADE80] font-medium' : 'text-[#A78BFA]'}>
              {dailyCompleted ? t.home.dailyCompleted : t.home.dailyPending}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">+{daily.xpReward} XP</span>
          </div>
          <h2 className="text-base md:text-lg font-semibold text-[#F5F7FB]">
            {daily.title[language]}
            {dailyGame ? ` — ${dailyGame.title[language]}` : ''}
          </h2>
          <p className="text-sm text-[#8996A8]">{daily.description[language]}</p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate({ page: 'play', gameId: daily.gameId })}
          className={`min-h-[44px] px-5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
            dailyCompleted
              ? 'bg-[#172338] text-[#4ADE80] border border-[#4ADE80]/30 hover:bg-[#1E2E4A]'
              : 'bg-[#A78BFA] text-[#080D18] hover:bg-[#B79EFC]'
          }`}
        >
          {t.home.dailyPlay}
        </button>
      </section>

      {/* Update Highlight / Release Notes Banner */}
      <section className="rounded-2xl bg-[#111827] border border-[#6EB4FF]/20 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5 min-w-0">
          <p className="text-sm font-semibold text-[#F5F7FB]">{t.home.updatesTitle}</p>
          <p className="text-xs text-[#8996A8] leading-relaxed">{t.home.updatesSummary}</p>
        </div>
        <button
          type="button"
          onClick={() => setShowUpdates(true)}
          className="min-h-[40px] px-4 rounded-xl bg-[#172338] border border-white/10 text-xs font-semibold text-[#6EB4FF] hover:bg-[#1E2E4A] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
        >
          {t.home.updatesBtn}
        </button>
      </section>

      {showUpdates && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="updates-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div className="w-full max-w-lg rounded-2xl bg-[#111827] border border-white/10 p-6 space-y-4">
            <h3 id="updates-dialog-title" className="text-lg font-bold text-[#F5F7FB]">
              {t.home.updatesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#8996A8] leading-relaxed">
              {t.home.updatesItems.map((item, idx) => (
                <li key={idx} className="rounded-xl bg-[#172338] px-3.5 py-2.5 text-[#F5F7FB]/90">
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setShowUpdates(false);
                  onNavigate({ page: 'games', category: 'ALL' });
                }}
                className="flex-1 min-h-[44px] rounded-xl bg-[#6EB4FF] text-[#080D18] text-sm font-bold hover:bg-[#8AC3FF] transition-colors"
              >
                {language === 'id' ? 'Jelajahi Game Baru' : 'Explore New Games'}
              </button>
              <button
                type="button"
                onClick={() => setShowUpdates(false)}
                className="min-h-[44px] px-5 rounded-xl bg-[#172338] text-[#F5F7FB] text-sm font-medium hover:bg-[#1E2E4A] transition-colors"
              >
                {t.home.updatesClose}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Popular Categories */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#F5F7FB]">{t.home.popularCategories}</h2>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'games', category: 'ALL' })}
            className="text-xs font-medium text-[#6EB4FF] hover:underline inline-flex items-center gap-1"
          >
            {t.home.viewAll}
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {CATEGORIES_ORDER.map((cat) => {
            const count = GAMES_CATALOG.filter((g) => g.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onNavigate({ page: 'games', category: cat })}
                className="min-h-[56px] rounded-xl bg-[#111827] border border-white/[0.07] px-3 py-2.5 text-left hover:border-[#6EB4FF]/50 hover:bg-[#172338] transition-colors flex flex-col justify-between"
              >
                <span className="text-sm font-medium text-[#F5F7FB] truncate">
                  {CATEGORY_LABELS[cat][language]}
                </span>
                <span className="text-[11px] text-[#8996A8] tabular-nums">
                  {count} {count === 1 && language === 'en' ? 'game' : t.library.gamesCount}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Games */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#F5F7FB]">{t.home.featuredTitle}</h2>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'games', category: 'ALL' })}
            className="text-xs font-medium text-[#6EB4FF] hover:underline inline-flex items-center gap-1"
          >
            {t.home.viewAll}
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              language={language}
              stat={progress.perGameStats[game.id]}
              isFavorite={progress.favorites.includes(game.id)}
              onOpenDetails={(gameId) => onNavigate({ page: 'details', gameId })}
              onPlayNow={(gameId) => onNavigate({ page: 'play', gameId })}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>

      {/* Recently Played & Favorites */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#F5F7FB]">{t.home.recentTitle}</h2>
          {recentGames.length === 0 ? (
            <div className="rounded-2xl bg-[#111827] border border-white/[0.07] p-5 text-sm text-[#8996A8]">
              {t.home.noRecent}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {recentGames.map((game) => (
                <GameCard
                  key={game.id}
                  game={game}
                  language={language}
                  stat={progress.perGameStats[game.id]}
                  isFavorite={progress.favorites.includes(game.id)}
                  onOpenDetails={(gameId) => onNavigate({ page: 'details', gameId })}
                  onPlayNow={(gameId) => onNavigate({ page: 'play', gameId })}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          )}
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#F5F7FB]">{t.home.favoritesTitle}</h2>
          {favoriteGames.length === 0 ? (
            <div className="rounded-2xl bg-[#111827] border border-white/[0.07] p-5 text-sm text-[#8996A8]">
              {t.home.noFavorites}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {favoriteGames.map((game) => (
                <GameCard
                  key={game.id}
                  game={game}
                  language={language}
                  stat={progress.perGameStats[game.id]}
                  isFavorite={true}
                  onOpenDetails={(gameId) => onNavigate({ page: 'details', gameId })}
                  onPlayNow={(gameId) => onNavigate({ page: 'play', gameId })}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
