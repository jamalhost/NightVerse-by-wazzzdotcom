import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  HelpCircle,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { GAMES_MAP } from '../data/games';
import { SCORE_UNIT_LABELS, TRANSLATIONS } from '../data/i18n';
import { audioEngine } from '../services/audio';
import type {
  AppRoute,
  GameComponentProps,
  GameResult,
  Language,
  PlayerProgress,
  PlayerSettings,
} from '../types';

const SnakeGame = lazy(() => import('../games/arcade/SnakeGame'));
const PongGame = lazy(() => import('../games/arcade/PongGame'));
const BreakoutGame = lazy(() => import('../games/arcade/BreakoutGame'));
const StarDodgeGame = lazy(() => import('../games/arcade/StarDodgeGame'));
const OrbitDashGame = lazy(() => import('../games/arcade/OrbitDashGame'));
const Game2048 = lazy(() => import('../games/puzzle/Game2048'));
const MemoryMatchGame = lazy(() => import('../games/puzzle/MemoryMatchGame'));
const SudokuGame = lazy(() => import('../games/puzzle/SudokuGame'));
const SlidingPuzzleGame = lazy(() => import('../games/puzzle/SlidingPuzzleGame'));
const MinesweeperGame = lazy(() => import('../games/puzzle/MinesweeperGame'));
const LightsOutGame = lazy(() => import('../games/puzzle/LightsOutGame'));
const NonogramGame = lazy(() => import('../games/puzzle/NonogramGame'));
const TicTacToeGame = lazy(() => import('../games/casual/TicTacToeGame'));
const ReactionTestGame = lazy(() => import('../games/casual/ReactionTestGame'));
const ColorMatchGame = lazy(() => import('../games/casual/ColorMatchGame'));
const NumberGuessGame = lazy(() => import('../games/quiz/NumberGuessGame'));
const WordGuessGame = lazy(() => import('../games/quiz/WordGuessGame'));
const MidnightTriviaGame = lazy(() => import('../games/quiz/MidnightTriviaGame'));
const MazeEscapeGame = lazy(() => import('../games/adventure/MazeEscapeGame'));
const DungeonHopGame = lazy(() => import('../games/adventure/DungeonHopGame'));
const VoidJumperGame = lazy(() => import('../games/adventure/VoidJumperGame'));
const HiddenObjectsGame = lazy(() => import('../games/mystery/HiddenObjectsGame'));
const MiniDetectiveGame = lazy(() => import('../games/mystery/MiniDetectiveGame'));
const CipherBreakGame = lazy(() => import('../games/mystery/CipherBreakGame'));
const NightFishingGame = lazy(() => import('../games/simulation/NightFishingGame'));
const CozyGardenGame = lazy(() => import('../games/simulation/CozyGardenGame'));
const PotionLabGame = lazy(() => import('../games/simulation/PotionLabGame'));
const StarlightConnectGame = lazy(() => import('../games/relaxing/StarlightConnectGame'));
const ZenMandalaGame = lazy(() => import('../games/relaxing/ZenMandalaGame'));
const BreathLanternGame = lazy(() => import('../games/relaxing/BreathLanternGame'));

const GAME_COMPONENTS: Record<string, React.LazyExoticComponent<React.FC<GameComponentProps>>> = {
  snake: SnakeGame,
  pong: PongGame,
  breakout: BreakoutGame,
  'star-dodge': StarDodgeGame,
  'orbit-dash': OrbitDashGame,
  '2048': Game2048,
  'memory-match': MemoryMatchGame,
  sudoku: SudokuGame,
  'sliding-puzzle': SlidingPuzzleGame,
  minesweeper: MinesweeperGame,
  'lights-out': LightsOutGame,
  nonogram: NonogramGame,
  'tic-tac-toe': TicTacToeGame,
  'reaction-test': ReactionTestGame,
  'color-match': ColorMatchGame,
  'number-guess': NumberGuessGame,
  'word-guess': WordGuessGame,
  'midnight-trivia': MidnightTriviaGame,
  'maze-escape': MazeEscapeGame,
  'dungeon-hop': DungeonHopGame,
  'void-jumper': VoidJumperGame,
  'hidden-objects': HiddenObjectsGame,
  'mini-detective': MiniDetectiveGame,
  'cipher-break': CipherBreakGame,
  'night-fishing': NightFishingGame,
  'cozy-garden': CozyGardenGame,
  'potion-lab': PotionLabGame,
  'starlight-connect': StarlightConnectGame,
  'zen-mandala': ZenMandalaGame,
  'breath-lantern': BreathLanternGame,
};

interface GamePlayerPageProps {
  gameId: string;
  language: Language;
  settings: PlayerSettings;
  progress: PlayerProgress;
  onUpdateSettings: (next: PlayerSettings) => void;
  onSaveGameState: (gameId: string, state: unknown) => void;
  onRecordGameResult: (
    gameId: string,
    result: GameResult
  ) => {
    xpEarned: number;
    isNewBest: boolean;
    newlyUnlockedAchievements: string[];
    dailyCompletedNow: boolean;
  };
  onNavigate: (route: AppRoute) => void;
}

export const GamePlayerPage: React.FC<GamePlayerPageProps> = ({
  gameId,
  language,
  settings,
  progress,
  onUpdateSettings,
  onSaveGameState,
  onRecordGameResult,
  onNavigate,
}) => {
  const game = GAMES_MAP[gameId];
  const GameComp = GAME_COMPONENTS[gameId];
  const t = TRANSLATIONS[language].player;
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [hasStarted, setHasStarted] = useState(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('autostart') === '1';
    }
    return false;
  });
  const [isPaused, setIsPaused] = useState(false);
  const [restartKey, setRestartKey] = useState(0);
  const [score, setScore] = useState(0);
  const [showGuide, setShowGuide] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [endSummary, setEndSummary] = useState<{
    result: GameResult;
    xpEarned: number;
    isNewBest: boolean;
    newlyUnlocked: string[];
    dailyCompletedNow: boolean;
  } | null>(null);

  useEffect(() => {
    if (!hasStarted) document.body.dataset.state = 'title';
    else if (endSummary) document.body.dataset.state = 'gameover';
    else if (isPaused) document.body.dataset.state = 'paused';
    else document.body.dataset.state = 'playing';

    return () => {
      delete document.body.dataset.state;
    };
  }, [hasStarted, isPaused, endSummary]);

  const handleStart = useCallback(() => {
    audioEngine.unlockFromGesture();
    audioEngine.play('tap');
    setHasStarted(true);
    setIsPaused(false);
    setEndSummary(null);
  }, []);

  const handleRestart = useCallback(() => {
    audioEngine.unlockFromGesture();
    audioEngine.play('tap');
    setIsPaused(false);
    setEndSummary(null);
    setScore(0);
    setHasStarted(true);
    setRestartKey((k) => k + 1);
  }, []);

  const handleGameOver = useCallback(
    (result: GameResult) => {
      const outcome = onRecordGameResult(gameId, result);
      audioEngine.play(result.won ? 'win' : 'lose');
      audioEngine.vibrate(result.won ? [25, 40, 25] : 30);
      setEndSummary({
        result,
        xpEarned: outcome.xpEarned,
        isNewBest: outcome.isNewBest,
        newlyUnlocked: outcome.newlyUnlockedAchievements,
        dailyCompletedNow: outcome.dailyCompletedNow,
      });
    },
    [gameId, onRecordGameResult]
  );

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Unsupported on iOS Safari — graceful no-op
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (!hasStarted && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handleStart();
        return;
      }
      if (hasStarted && !endSummary && (e.key === 'Escape' || e.key.toLowerCase() === 'p')) {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
      if (hasStarted && e.key.toLowerCase() === 'r' && !e.metaKey && !e.ctrlKey) {
        if (gameId !== 'word-guess') {
          e.preventDefault();
          handleRestart();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasStarted, endSummary, gameId, handleStart, handleRestart]);

  if (!game || !GameComp) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-4">
        <p className="text-[#8996A8]">Game not available.</p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'games', category: 'ALL' })}
          className="px-4 py-2 rounded-xl bg-[#6EB4FF] text-[#080D18] text-sm font-semibold"
        >
          {t.exit}
        </button>
      </div>
    );
  }

  const bestScore = progress.perGameStats[gameId]?.bestScore;

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col bg-[#080D18] text-[#F5F7FB] select-none"
    >
      {/* Compact Game Player Top HUD */}
      <header className="h-14 px-3 sm:px-5 bg-[#111827] border-b border-white/[0.08] flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              audioEngine.play('tap');
              onNavigate({ page: 'details', gameId });
            }}
            aria-label={t.backToDetails}
            className="min-w-[40px] min-h-[40px] rounded-xl bg-[#172338] hover:bg-[#1E2E4A] flex items-center justify-center text-[#F5F7FB] shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h1 className="text-sm font-semibold text-[#F5F7FB] truncate">
              {game.title[language]}
            </h1>
            <div className="flex items-center gap-2 text-[11px] text-[#8996A8] font-mono-num">
              <span>
                {t.score}: <strong className="text-[#6EB4FF]">{score}</strong>
              </span>
              {bestScore != null && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {t.best}: {bestScore}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onUpdateSettings({ ...settings, muted: !settings.muted });
            }}
            aria-label={settings.muted ? t.soundOff : t.soundOn}
            className="min-w-[40px] min-h-[40px] rounded-xl bg-[#172338] hover:bg-[#1E2E4A] flex items-center justify-center text-[#F5F7FB]"
          >
            {settings.muted ? (
              <VolumeX className="w-4 h-4 text-[#8996A8]" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#6EB4FF]" />
            )}
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              setShowGuide((g) => !g);
            }}
            aria-label={t.howToPlayToggle}
            className="min-w-[40px] min-h-[40px] rounded-xl bg-[#172338] hover:bg-[#1E2E4A] flex items-center justify-center text-[#F5F7FB]"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          {hasStarted && (
            <>
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  setIsPaused((p) => !p);
                }}
                aria-label={isPaused ? t.resume : t.pause}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-[#172338] hover:bg-[#1E2E4A] flex items-center justify-center text-[#F5F7FB]"
              >
                {isPaused ? <Play className="w-4 h-4 text-[#4ADE80]" /> : <Pause className="w-4 h-4" />}
              </button>

              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  handleRestart();
                }}
                aria-label={t.restart}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-[#172338] hover:bg-[#1E2E4A] flex items-center justify-center text-[#F5F7FB]"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </>
          )}

          {typeof document !== 'undefined' && document.fullscreenEnabled && (
            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                void toggleFullscreen();
              }}
              aria-label={t.fullscreen}
              className="hidden sm:flex min-w-[40px] min-h-[40px] rounded-xl bg-[#172338] hover:bg-[#1E2E4A] items-center justify-center text-[#F5F7FB]"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          )}
        </div>
      </header>

      {/* Main Play Stage */}
      <main className="relative flex-1 flex items-center justify-center p-3 sm:p-5 overflow-hidden">
        {!hasStarted ? (
          <div className="w-full max-w-md rounded-3xl bg-[#111827] border border-white/[0.08] p-6 sm:p-8 text-center space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#6EB4FF]">{game.controlsHint[language]}</p>
              <h2 className="text-2xl font-bold text-[#F5F7FB]">{game.title[language]}</h2>
              <p className="text-sm text-[#8996A8] leading-relaxed">
                {game.description[language]}
              </p>
            </div>
            <ul className="text-left text-xs text-[#8996A8] space-y-1.5 bg-[#172338] rounded-2xl p-4">
              {game.instructions[language].map((line, i) => (
                <li key={i}>• {line}</li>
              ))}
            </ul>
            <button
              type="button"
              data-start="true"
              onClick={handleStart}
              className="w-full min-h-[48px] rounded-xl bg-[#6EB4FF] text-[#080D18] text-sm font-bold hover:bg-[#8AC3FF] transition-colors inline-flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              {TRANSLATIONS[language].details.playNow}
            </button>
          </div>
        ) : (
          <Suspense
            fallback={
              <div className="text-sm text-[#8996A8]">
                {language === 'id' ? 'Memuat permainan...' : 'Loading game...'}
              </div>
            }
          >
            <div className="w-full max-w-4xl flex flex-col items-center justify-center">
              <GameComp
                key={`${gameId}-${restartKey}`}
                gameId={gameId}
                language={language}
                isPaused={isPaused || showGuide || Boolean(endSummary)}
                restartKey={restartKey}
                savedState={progress.gameSaves[gameId]}
                onSaveState={(st) => onSaveGameState(gameId, st)}
                onScoreChange={setScore}
                onGameOver={handleGameOver}
                onPauseRequest={() => setIsPaused(true)}
              />
            </div>
          </Suspense>
        )}

        {/* Guide Modal */}
        {showGuide && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          >
            <div className="w-full max-w-md rounded-2xl bg-[#111827] border border-white/10 p-6 space-y-4">
              <h3 className="text-lg font-semibold text-[#F5F7FB]">
                {TRANSLATIONS[language].details.howToPlay} — {game.title[language]}
              </h3>
              <ol className="space-y-2 text-sm text-[#8996A8] list-decimal list-inside">
                {game.instructions[language].map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-full min-h-[44px] rounded-xl bg-[#6EB4FF] text-[#080D18] text-sm font-semibold"
              >
                {TRANSLATIONS[language].pwa.close}
              </button>
            </div>
          </div>
        )}

        {/* Pause Modal */}
        {isPaused && !endSummary && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          >
            <div className="w-full max-w-sm rounded-2xl bg-[#111827] border border-white/10 p-6 text-center space-y-4">
              <h3 className="text-xl font-bold text-[#F5F7FB]">{t.pausedTitle}</h3>
              <p className="text-sm text-[#8996A8]">{t.pausedDesc}</p>
              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsPaused(false)}
                  className="w-full min-h-[44px] rounded-xl bg-[#6EB4FF] text-[#080D18] text-sm font-bold"
                >
                  {t.resume}
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="w-full min-h-[44px] rounded-xl bg-[#172338] text-[#F5F7FB] text-sm font-semibold"
                >
                  {t.restart}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'details', gameId })}
                  className="w-full min-h-[44px] rounded-xl bg-transparent border border-white/10 text-[#8996A8] text-sm font-medium hover:text-[#F5F7FB]"
                >
                  {t.exit}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Game Over / Victory Modal */}
        {endSummary && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          >
            <div className="w-full max-w-sm rounded-3xl bg-[#111827] border border-white/10 p-6 text-center space-y-5">
              <div className="space-y-1">
                <p
                  className={`text-xs font-semibold ${
                    endSummary.result.won ? 'text-[#4ADE80]' : 'text-[#A78BFA]'
                  }`}
                >
                  {endSummary.isNewBest
                    ? t.newBest
                    : endSummary.result.won
                      ? t.victoryTitle
                      : t.gameOverTitle}
                </p>
                <h3 className="text-2xl font-bold text-[#F5F7FB]">{game.title[language]}</h3>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#172338] p-4">
                <div>
                  <p className="text-xs text-[#8996A8]">{t.score}</p>
                  <p className="text-xl font-bold font-mono-num text-[#F5F7FB] mt-0.5">
                    {endSummary.result.score} {SCORE_UNIT_LABELS[game.scoreUnit][language]}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#8996A8]">{t.xpGained}</p>
                  <p className="text-xl font-bold font-mono-num text-[#4ADE80] mt-0.5">
                    +{endSummary.xpEarned}
                  </p>
                </div>
              </div>

              {endSummary.dailyCompletedNow && (
                <p className="text-xs font-medium text-[#4ADE80]">
                  {TRANSLATIONS[language].home.dailyCompleted}!
                </p>
              )}

              {endSummary.newlyUnlocked.length > 0 && (
                <div className="rounded-xl bg-[#172338] border border-[#4ADE80]/30 px-3 py-2 text-xs text-[#F5F7FB]">
                  {endSummary.newlyUnlocked
                    .map((id) => ACHIEVEMENTS.find((a) => a.id === id)?.title[language] ?? id)
                    .join(', ')}
                </div>
              )}

              <div className="space-y-2.5">
                <button
                  type="button"
                  data-start="true"
                  onClick={handleRestart}
                  className="w-full min-h-[46px] rounded-xl bg-[#6EB4FF] text-[#080D18] text-sm font-bold hover:bg-[#8AC3FF]"
                >
                  {t.playAgain}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'details', gameId })}
                  className="w-full min-h-[44px] rounded-xl bg-[#172338] text-[#F5F7FB] text-sm font-medium"
                >
                  {t.backToDetails}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
