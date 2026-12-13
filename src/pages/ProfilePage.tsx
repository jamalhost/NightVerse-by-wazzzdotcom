import React, { useState } from 'react';
import { Check, Settings } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { AVATAR_OPTIONS } from '../data/avatars';
import { GAMES_MAP } from '../data/games';
import { TRANSLATIONS } from '../data/i18n';
import type { AppRoute, Language, PlayerProfile, PlayerProgress } from '../types';
import { AvatarArt } from '../components/AvatarArt';
import { GameCard } from '../components/GameCard';
import { getLevelProgress, getNightRank } from '../utils/progression';

interface ProfilePageProps {
  language: Language;
  profile: PlayerProfile;
  progress: PlayerProgress;
  onUpdateProfile: (next: PlayerProfile) => void;
  onNavigate: (route: AppRoute) => void;
  onToggleFavorite: (gameId: string) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  language,
  profile,
  progress,
  onUpdateProfile,
  onNavigate,
  onToggleFavorite,
}) => {
  const [nameInput, setNameInput] = useState(profile.username);
  const [savedNotice, setSavedNotice] = useState(false);

  const t = TRANSLATIONS[language].profile;
  const levelInfo = getLevelProgress(progress.xp);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim().slice(0, 24);
    if (!cleaned) return;
    onUpdateProfile({ ...profile, username: cleaned });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const favoriteGames = progress.favorites.map((id) => GAMES_MAP[id]).filter(Boolean);
  const recentGames = progress.recentlyPlayed.map((id) => GAMES_MAP[id]).filter(Boolean);
  const unlockedBadges = ACHIEVEMENTS.filter((a) =>
    progress.unlockedAchievements.includes(a.id)
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#F5F7FB]">{t.title}</h1>
          <p className="mt-1 text-sm text-[#8996A8]">{t.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'settings' })}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl bg-[#172338] border border-white/10 text-sm font-medium text-[#F5F7FB] hover:bg-[#1E2E4A] transition-colors self-start"
        >
          <Settings className="w-4 h-4 text-[#6EB4FF]" />
          {t.openSettings}
        </button>
      </div>

      {/* Identity + Avatar Selection */}
      <section className="rounded-2xl bg-[#111827] border border-white/[0.08] p-5 md:p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <AvatarArt avatarId={profile.avatarId} className="w-20 h-20 shrink-0" />
          <form onSubmit={handleSaveName} className="flex-1 space-y-2">
            <label htmlFor="player-username" className="block text-xs font-medium text-[#8996A8]">
              {t.usernameLabel}
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                id="player-username"
                type="text"
                maxLength={24}
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="flex-1 min-h-[44px] rounded-xl bg-[#172338] border border-white/10 px-3.5 text-sm text-[#F5F7FB] focus:outline-none focus:border-[#6EB4FF]"
              />
              <button
                type="submit"
                className="min-h-[44px] px-5 rounded-xl bg-[#6EB4FF] text-[#080D18] text-sm font-semibold hover:bg-[#8AC3FF] transition-colors whitespace-nowrap"
              >
                {t.saveName}
              </button>
            </div>
            {savedNotice && (
              <p className="text-xs text-[#4ADE80] inline-flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                {t.savedToast}
              </p>
            )}
          </form>
        </div>

        <div className="space-y-3 pt-4 border-t border-white/[0.06]">
          <h2 className="text-sm font-semibold text-[#F5F7FB]">{t.chooseAvatar}</h2>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
            {AVATAR_OPTIONS.map((av) => {
              const selected = profile.avatarId === av.id;
              return (
                <button
                  key={av.id}
                  type="button"
                  onClick={() => onUpdateProfile({ ...profile, avatarId: av.id })}
                  aria-label={av.label[language]}
                  aria-pressed={selected}
                  className={`p-2 rounded-2xl flex flex-col items-center gap-1.5 border transition-colors ${
                    selected
                      ? 'bg-[#172338] border-[#6EB4FF]'
                      : 'bg-[#080D18]/40 border-white/[0.06] hover:border-white/20'
                  }`}
                >
                  <AvatarArt avatarId={av.id} className="w-11 h-11" />
                  <span className="text-[11px] text-[#8996A8] truncate w-full text-center">
                    {av.label[language]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Summary */}
      <section className="rounded-2xl bg-[#111827] border border-white/[0.08] p-5">
        <h2 className="text-base font-semibold text-[#F5F7FB] mb-4">{t.statsTitle}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          <div>
            <p className="text-xs text-[#8996A8]">Level</p>
            <p className="text-xl font-bold font-mono-num text-[#6EB4FF] mt-0.5">
              {levelInfo.level}
            </p>
            <p className="text-[11px] text-[#8996A8]">{getNightRank(levelInfo.level)[language]}</p>
          </div>
          <div>
            <p className="text-xs text-[#8996A8]">{TRANSLATIONS[language].home.streakLabel}</p>
            <p className="text-xl font-bold font-mono-num text-[#4ADE80] mt-0.5">
              {progress.streak?.currentDays ?? 0} {TRANSLATIONS[language].home.daysUnit}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#8996A8]">XP</p>
            <p className="text-xl font-bold font-mono-num text-[#F5F7FB] mt-0.5">{progress.xp}</p>
          </div>
          <div>
            <p className="text-xs text-[#8996A8]">{TRANSLATIONS[language].achievements.totalPlays}</p>
            <p className="text-xl font-bold font-mono-num text-[#F5F7FB] mt-0.5">
              {progress.totalGamesPlayed}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#8996A8]">{t.collectionTitle}</p>
            <p className="text-xl font-bold font-mono-num text-[#4ADE80] mt-0.5">
              {unlockedBadges.length}/{ACHIEVEMENTS.length}
            </p>
          </div>
        </div>
      </section>

      {/* Favorites */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#F5F7FB]">{t.favoritesTitle}</h2>
        {favoriteGames.length === 0 ? (
          <div className="rounded-2xl bg-[#111827] border border-white/[0.07] p-5 text-sm text-[#8996A8]">
            {TRANSLATIONS[language].home.noFavorites}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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

      {/* Recently Played */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#F5F7FB]">{t.recentTitle}</h2>
        {recentGames.length === 0 ? (
          <div className="rounded-2xl bg-[#111827] border border-white/[0.07] p-5 text-sm text-[#8996A8]">
            {TRANSLATIONS[language].home.noRecent}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
    </div>
  );
};
