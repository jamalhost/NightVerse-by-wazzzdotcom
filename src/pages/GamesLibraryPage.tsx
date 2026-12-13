import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CATEGORY_LABELS, TRANSLATIONS } from '../data/i18n';
import { GAMES_CATALOG } from '../data/games';
import type { AppRoute, GameCategory, Language, PlayerProgress } from '../types';
import { GameCard } from '../components/GameCard';

interface GamesLibraryPageProps {
  language: Language;
  initialCategory?: GameCategory | 'ALL';
  progress: PlayerProgress;
  onNavigate: (route: AppRoute) => void;
  onToggleFavorite: (gameId: string) => void;
}

type SortKey = 'featured' | 'newest' | 'name' | 'best' | 'quickest';

const ALL_CATEGORIES: Array<GameCategory | 'ALL'> = [
  'ALL',
  'ARCADE',
  'PUZZLE',
  'ADVENTURE',
  'MYSTERY',
  'SIMULATION',
  'RELAXING',
  'QUIZ',
  'CASUAL',
];

export const GamesLibraryPage: React.FC<GamesLibraryPageProps> = ({
  language,
  initialCategory = 'ALL',
  progress,
  onNavigate,
  onToggleFavorite,
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<GameCategory | 'ALL'>(initialCategory);
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [newOnly, setNewOnly] = useState(false);

  const t = TRANSLATIONS[language].library;

  const filteredGames = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = GAMES_CATALOG.filter((game) => {
      if (selectedCategory !== 'ALL' && game.category !== selectedCategory) return false;
      if (newOnly && game.status !== 'new') return false;
      if (!q) return true;
      return (
        game.title[language].toLowerCase().includes(q) ||
        game.description[language].toLowerCase().includes(q) ||
        CATEGORY_LABELS[game.category][language].toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'newest') {
        const rank = { new: 0, featured: 1, available: 2 };
        return rank[a.status] - rank[b.status];
      }
      if (sortBy === 'name') {
        return a.title[language].localeCompare(b.title[language]);
      }
      if (sortBy === 'quickest') {
        return a.estimatedMinutes - b.estimatedMinutes;
      }
      if (sortBy === 'best') {
        const sa = progress.perGameStats[a.id]?.bestScore ?? -1;
        const sb = progress.perGameStats[b.id]?.bestScore ?? -1;
        return sb - sa;
      }
      const rank = { featured: 0, new: 1, available: 2 };
      return rank[a.status] - rank[b.status];
    });
  }, [search, selectedCategory, sortBy, newOnly, language, progress.perGameStats]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#F5F7FB]">{t.title}</h1>
          <p className="mt-1 text-sm text-[#8996A8]">{t.subtitle}</p>
        </div>
        <p className="text-xs text-[#8996A8] tabular-nums">
          {filteredGames.length} {t.gamesCount}
        </p>
      </div>

      {/* Search + Sort Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#8996A8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <label htmlFor="game-search-input" className="sr-only">
            {t.searchPlaceholder}
          </label>
          <input
            id="game-search-input"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full min-h-[44px] rounded-xl bg-[#111827] border border-white/10 pl-10 pr-10 text-sm text-[#F5F7FB] placeholder:text-[#8996A8] focus:outline-none focus:border-[#6EB4FF]"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center text-[#8996A8] hover:text-[#F5F7FB]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={newOnly}
            onClick={() => setNewOnly((v) => !v)}
            className={`min-h-[44px] px-3.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
              newOnly
                ? 'bg-[#4ADE80]/20 border-[#4ADE80] text-[#4ADE80]'
                : 'bg-[#111827] border-white/10 text-[#8996A8] hover:text-[#F5F7FB]'
            }`}
          >
            {t.newOnly}
          </button>
          <label htmlFor="sort-games-select" className="text-xs text-[#8996A8] whitespace-nowrap">
            {t.sortLabel}
          </label>
          <select
            id="sort-games-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="min-h-[44px] rounded-xl bg-[#111827] border border-white/10 px-3 text-sm text-[#F5F7FB] focus:outline-none focus:border-[#6EB4FF]"
          >
            <option value="featured">{t.sortFeatured}</option>
            <option value="newest">{t.sortNewest}</option>
            <option value="name">{t.sortName}</option>
            <option value="best">{t.sortBest}</option>
            <option value="quickest">{t.sortQuickest}</option>
          </select>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label={TRANSLATIONS[language].details.category}
        className="flex items-center gap-2 overflow-x-auto pb-1"
      >
        {ALL_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          const label = cat === 'ALL' ? t.all : CATEGORY_LABELS[cat][language];
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[40px] px-4 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-[#6EB4FF] text-[#080D18]'
                  : 'bg-[#111827] text-[#8996A8] border border-white/[0.07] hover:text-[#F5F7FB]'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Games Grid */}
      {filteredGames.length === 0 ? (
        <div className="rounded-2xl bg-[#111827] border border-white/[0.08] p-8 text-center space-y-3">
          <p className="text-sm text-[#8996A8]">{t.empty}</p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setSelectedCategory('ALL');
              setNewOnly(false);
            }}
            className="min-h-[40px] px-4 rounded-xl bg-[#172338] text-[#6EB4FF] text-xs font-semibold hover:bg-[#1E2E4A]"
          >
            {t.clearFilter}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredGames.map((game) => (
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
    </div>
  );
};
