import React, { useEffect, useState } from 'react';
import { RefreshCw, Wifi, WifiOff } from 'lucide-react';
import { GAMES_CATALOG } from '../data/games';
import { CATEGORY_LABELS, TRANSLATIONS } from '../data/i18n';
import {
  inspectServiceWorkerCaches,
  isGameOfflineReady,
  useOnlineStatus,
  type CacheInspectionResult,
} from '../services/pwaCache';
import type { AppRoute, Language, PlayerProgress } from '../types';
import { GameCard } from '../components/GameCard';

interface OfflinePageProps {
  language: Language;
  progress: PlayerProgress;
  onNavigate: (route: AppRoute) => void;
  onToggleFavorite: (gameId: string) => void;
}

export const OfflinePage: React.FC<OfflinePageProps> = ({
  language,
  progress,
  onNavigate,
  onToggleFavorite,
}) => {
  const isOnline = useOnlineStatus();
  const [cacheInfo, setCacheInfo] = useState<CacheInspectionResult | null>(null);
  const t = TRANSLATIONS[language].offline;

  const inspect = async () => {
    const res = await inspectServiceWorkerCaches();
    setCacheInfo(res);
  };

  useEffect(() => {
    void inspect();
  }, []);

  const cachedGames = cacheInfo
    ? GAMES_CATALOG.filter((g) => isGameOfflineReady(g.coverImage, cacheInfo))
    : [];
  const uncachedGames = cacheInfo
    ? GAMES_CATALOG.filter((g) => !isGameOfflineReady(g.coverImage, cacheInfo))
    : GAMES_CATALOG;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-[#111827] border border-white/[0.08] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold">
            {isOnline ? (
              <>
                <Wifi className="w-4 h-4 text-[#4ADE80]" />
                <span className="text-[#4ADE80]">{t.onlineBadge}</span>
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4 text-[#A78BFA]" />
                <span className="text-[#A78BFA]">{t.offlineBadge}</span>
              </>
            )}
          </div>
          <h1 className="text-2xl font-bold text-[#F5F7FB]">{t.title}</h1>
          <p className="text-sm text-[#8996A8] max-w-2xl">
            {isOnline ? t.onlineDesc : t.offlineDesc}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            void inspect();
            if (navigator.onLine) {
              onNavigate({ page: 'home' });
            }
          }}
          className="min-h-[44px] px-5 rounded-xl bg-[#6EB4FF] text-[#080D18] text-sm font-semibold hover:bg-[#8AC3FF] transition-colors inline-flex items-center gap-2 self-start shrink-0"
        >
          <RefreshCw className="w-4 h-4" />
          {t.retry}
        </button>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#F5F7FB]">
          {t.cachedGamesTitle} ({cachedGames.length})
        </h2>
        {cachedGames.length === 0 ? (
          <div className="rounded-2xl bg-[#111827] border border-white/[0.07] p-5 text-sm text-[#8996A8]">
            {t.noCached}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cachedGames.map((game) => (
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

      {uncachedGames.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#F5F7FB]">
            {t.unavailableTitle} ({uncachedGames.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {uncachedGames.map((game) => (
              <div
                key={game.id}
                className="rounded-2xl bg-[#111827] border border-white/[0.06] p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#F5F7FB] truncate">
                    {game.title[language]}
                  </p>
                  <p className="text-xs text-[#8996A8]">
                    {CATEGORY_LABELS[game.category][language]} · {t.uncachedTag}
                  </p>
                </div>
                {isOnline && (
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'play', gameId: game.id })}
                    className="min-h-[36px] px-3 rounded-lg bg-[#172338] text-xs font-medium text-[#6EB4FF] shrink-0"
                  >
                    {language === 'id' ? 'Main' : 'Play'}
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
