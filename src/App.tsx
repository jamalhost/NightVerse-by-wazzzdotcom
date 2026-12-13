import { useCallback, useEffect, useRef, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';
import { ACHIEVEMENTS } from './data/achievements';
import { GAMES_CATALOG, GAMES_MAP } from './data/games';
import { AppShell } from './layouts/AppShell';
import { AchievementsPage } from './pages/AchievementsPage';
import { GameDetailsPage } from './pages/GameDetailsPage';
import { GamePlayerPage } from './pages/GamePlayerPage';
import { GamesLibraryPage } from './pages/GamesLibraryPage';
import { HomePage } from './pages/HomePage';
import { OfflinePage } from './pages/OfflinePage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import { SplashScreen } from './components/SplashScreen';
import { SWUpdateBanner } from './components/PWAControls';
import { audioEngine } from './services/audio';
import {
  DEFAULT_PROFILE,
  DEFAULT_SETTINGS,
  loadAllLocalData,
  resetAllData,
  saveProfile,
  saveProgress,
  saveSettings,
} from './storage/db';
import type {
  AppRoute,
  GameCategory,
  GameResult,
  NightverseSaveBundle,
  PlayerProfile,
  PlayerProgress,
  PlayerSettings,
} from './types';
import {
  applyGameResultToProgress,
  createInitialProgress,
  evaluateAchievements,
  pickQuickPlayGame,
} from './utils/progression';

export default function App() {
  const [showSplash, setShowSplash] = useState(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('autostart') !== '1';
    }
    return true;
  });

  const [loaded, setLoaded] = useState(false);
  const [profile, setProfile] = useState<PlayerProfile>(DEFAULT_PROFILE);
  const [settings, setSettings] = useState<PlayerSettings>(DEFAULT_SETTINGS);
  const [progress, setProgress] = useState<PlayerProgress>(() => createInitialProgress());
  const [route, setRoute] = useState<AppRoute>({ page: 'home' });

  const [swNeedRefresh, setSwNeedRefresh] = useState(false);
  const updateSWRef = useRef<((reloadPage?: boolean) => Promise<void>) | null>(null);

  // Hydrate from IndexedDB
  useEffect(() => {
    void loadAllLocalData().then((data) => {
      setProfile(data.profile);
      setSettings(data.settings);
      setProgress(data.progress);
      audioEngine.updateSettings(data.settings);
      document.documentElement.lang = data.settings.language;
      setLoaded(true);
    });
  }, []);

  // Register Service Worker update prompt
  useEffect(() => {
    try {
      const updateSW = registerSW({
        onNeedRefresh() {
          setSwNeedRefresh(true);
        },
      });
      updateSWRef.current = updateSW;
    } catch {
      // Ignore if SW unsupported in current environment
    }
  }, []);

  // Unlock Web Audio on first user interaction
  useEffect(() => {
    const unlock = () => {
      audioEngine.unlockFromGesture();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  // Sync reduced motion & language
  useEffect(() => {
    document.documentElement.lang = settings.language;
    document.documentElement.classList.toggle('reduced-motion', settings.reducedMotion);
  }, [settings.language, settings.reducedMotion]);

  const handleUpdateProfile = useCallback((next: PlayerProfile) => {
    setProfile(next);
    void saveProfile(next);
  }, []);

  const handleUpdateSettings = useCallback((next: PlayerSettings) => {
    setSettings(next);
    audioEngine.updateSettings(next);
    void saveSettings(next);
  }, []);

  const handleToggleFavorite = useCallback((gameId: string) => {
    audioEngine.play('tap');
    setProgress((prev) => {
      const exists = prev.favorites.includes(gameId);
      const nextFavs = exists
        ? prev.favorites.filter((id) => id !== gameId)
        : [...prev.favorites, gameId];
      const intermediate: PlayerProgress = { ...prev, favorites: nextFavs };
      const unlocked = evaluateAchievements(intermediate, ACHIEVEMENTS, GAMES_MAP);
      const next: PlayerProgress =
        unlocked.length > 0
          ? {
              ...intermediate,
              unlockedAchievements: [...intermediate.unlockedAchievements, ...unlocked],
            }
          : intermediate;
      void saveProgress(next);
      return next;
    });
  }, []);

  const handleSaveGameState = useCallback((gameId: string, state: unknown) => {
    setProgress((prev) => {
      const next: PlayerProgress = {
        ...prev,
        gameSaves: {
          ...prev.gameSaves,
          [gameId]: state,
        },
      };
      void saveProgress(next);
      return next;
    });
  }, []);

  const handleRecordGameResult = useCallback(
    (gameId: string, result: GameResult) => {
      const outcome = applyGameResultToProgress(
        progress,
        gameId,
        result,
        GAMES_MAP,
        ACHIEVEMENTS
      );
      setProgress(outcome.nextProgress);
      void saveProgress(outcome.nextProgress);
      return {
        xpEarned: outcome.xpEarned,
        isNewBest: outcome.isNewBest,
        newlyUnlockedAchievements: outcome.newlyUnlockedAchievements,
        dailyCompletedNow: outcome.dailyCompletedNow,
      };
    },
    [progress]
  );

  const handleQuickPlay = useCallback(
    (category?: GameCategory | 'ALL') => {
      audioEngine.play('tap');
      const cat = category ?? settings.quickPlayCategory;
      const currentId = route.page === 'play' || route.page === 'details' ? route.gameId : undefined;
      const picked = pickQuickPlayGame(GAMES_CATALOG, cat, currentId);
      if (picked) {
        setRoute({ page: 'play', gameId: picked.id });
      }
    },
    [settings.quickPlayCategory, route]
  );

  const handleImportBundle = useCallback(
    async (bundle: NightverseSaveBundle) => {
      setProfile(bundle.profile);
      setSettings(bundle.settings);
      setProgress(bundle.progress);
      audioEngine.updateSettings(bundle.settings);
      await Promise.all([
        saveProfile(bundle.profile),
        saveSettings(bundle.settings),
        saveProgress(bundle.progress),
      ]);
    },
    []
  );

  const handleResetAll = useCallback(async () => {
    const fresh = await resetAllData();
    setProfile(fresh.profile);
    setSettings(fresh.settings);
    setProgress(fresh.progress);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <>
      {showSplash && (
        <SplashScreen language={settings.language} onFinish={() => setShowSplash(false)} />
      )}

      {loaded && (
        <AppShell
          route={route}
          language={settings.language}
          onNavigate={navigate}
          onQuickPlay={() => handleQuickPlay()}
        >
          {route.page === 'home' && (
            <HomePage
              language={settings.language}
              profile={profile}
              progress={progress}
              settings={settings}
              onNavigate={navigate}
              onQuickPlay={handleQuickPlay}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {route.page === 'games' && (
            <GamesLibraryPage
              language={settings.language}
              initialCategory={route.category ?? 'ALL'}
              progress={progress}
              onNavigate={navigate}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {route.page === 'details' && (
            <GameDetailsPage
              gameId={route.gameId}
              language={settings.language}
              progress={progress}
              onNavigate={navigate}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {route.page === 'play' && (
            <GamePlayerPage
              gameId={route.gameId}
              language={settings.language}
              settings={settings}
              progress={progress}
              onUpdateSettings={handleUpdateSettings}
              onSaveGameState={handleSaveGameState}
              onRecordGameResult={handleRecordGameResult}
              onNavigate={navigate}
            />
          )}

          {route.page === 'achievements' && (
            <AchievementsPage language={settings.language} progress={progress} />
          )}

          {route.page === 'profile' && (
            <ProfilePage
              language={settings.language}
              profile={profile}
              progress={progress}
              onUpdateProfile={handleUpdateProfile}
              onNavigate={navigate}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {route.page === 'settings' && (
            <SettingsPage
              language={settings.language}
              profile={profile}
              settings={settings}
              progress={progress}
              onUpdateSettings={handleUpdateSettings}
              onImportBundle={handleImportBundle}
              onResetAll={handleResetAll}
              onNavigate={navigate}
            />
          )}

          {route.page === 'offline' && (
            <OfflinePage
              language={settings.language}
              progress={progress}
              onNavigate={navigate}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        </AppShell>
      )}

      <SWUpdateBanner
        language={settings.language}
        visible={swNeedRefresh}
        onUpdate={() => {
          void updateSWRef.current?.(true);
        }}
      />
    </>
  );
}
