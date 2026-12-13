import React from 'react';
import {
  Award,
  Binary,
  BookOpen,
  Brain,
  CalendarCheck,
  Compass,
  Crown,
  Flame,
  FlaskConical,
  Gamepad2,
  Grid3x3,
  Heart,
  KeyRound,
  Lock,
  Moon,
  Puzzle,
  Search,
  Shield,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { TRANSLATIONS } from '../data/i18n';
import type { Language, PlayerProgress } from '../types';
import { getLevelProgress } from '../utils/progression';

interface AchievementsPageProps {
  language: Language;
  progress: PlayerProgress;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  Compass,
  Moon,
  Gamepad2,
  Puzzle,
  Brain,
  Grid3x3,
  Search,
  CalendarCheck,
  Heart,
  Award,
  Flame,
  Shield,
  KeyRound,
  BookOpen,
  Crown,
  Zap,
  Trophy,
  Binary,
  FlaskConical,
};

export const AchievementsPage: React.FC<AchievementsPageProps> = ({ language, progress }) => {
  const t = TRANSLATIONS[language].achievements;
  const levelInfo = getLevelProgress(progress.xp);
  const unlockedCount = progress.unlockedAchievements.length;
  const uniqueGamesPlayed = Object.keys(progress.perGameStats).length;

  const unlockedList = ACHIEVEMENTS.filter((a) => progress.unlockedAchievements.includes(a.id));
  const lockedList = ACHIEVEMENTS.filter((a) => !progress.unlockedAchievements.includes(a.id));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-[#F5F7FB]">{t.title}</h1>
        <p className="mt-1 text-sm text-[#8996A8]">{t.subtitle}</p>
      </div>

      {/* Level & Stats Strip */}
      <section className="rounded-2xl bg-[#111827] border border-white/[0.08] p-5 space-y-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-[#8996A8]">{t.currentLevel}</p>
            <p className="text-2xl font-bold font-mono-num text-[#6EB4FF] mt-1">
              Lv. {levelInfo.level}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#8996A8]">Total XP</p>
            <p className="text-2xl font-bold font-mono-num text-[#F5F7FB] mt-1">
              {progress.xp}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#8996A8]">{t.totalPlays}</p>
            <p className="text-2xl font-bold font-mono-num text-[#F5F7FB] mt-1">
              {progress.totalGamesPlayed}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#8996A8]">{t.badgesEarned}</p>
            <p className="text-2xl font-bold font-mono-num text-[#4ADE80] mt-1">
              {unlockedCount}/{ACHIEVEMENTS.length}
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-[#8996A8] tabular-nums">
            <span>
              {t.uniquePlayed}: {uniqueGamesPlayed}
            </span>
            <span>
              {levelInfo.xpIntoLevel} / {levelInfo.nextLevelXp - levelInfo.currentLevelXp} XP
            </span>
          </div>
          <div className="h-2 rounded-full bg-[#172338] overflow-hidden">
            <div
              className="h-full bg-[#6EB4FF] transition-all duration-300"
              style={{ width: `${levelInfo.percent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Unlocked Badges */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#F5F7FB]">
          {t.unlocked} ({unlockedList.length})
        </h2>
        {unlockedList.length === 0 ? (
          <div className="rounded-2xl bg-[#111827] border border-white/[0.07] p-5 text-sm text-[#8996A8]">
            {language === 'id'
              ? 'Belum ada lencana terbuka. Mainkan satu permainan untuk membuka lencana pertama!'
              : 'No badges unlocked yet. Play any game to earn your first midnight badge!'}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {unlockedList.map((ach) => {
              const Icon = ICON_MAP[ach.icon] ?? Award;
              return (
                <div
                  key={ach.id}
                  className="rounded-2xl bg-[#172338] border border-[#4ADE80]/30 p-4 flex items-start gap-3.5"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#4ADE80]/15 text-[#4ADE80] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-[#F5F7FB] truncate">
                        {ach.title[language]}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs text-[#8996A8] leading-relaxed">
                      {ach.description[language]}
                    </p>
                    <p className="mt-2 text-xs font-mono-num text-[#4ADE80]">+{ach.xpReward} XP</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Locked Badges */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#F5F7FB]">
          {t.locked} ({lockedList.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {lockedList.map((ach) => (
            <div
              key={ach.id}
              className="rounded-2xl bg-[#111827] border border-white/[0.07] p-4 flex items-start gap-3.5 opacity-80"
            >
              <div className="w-11 h-11 rounded-xl bg-[#172338] text-[#8996A8] flex items-center justify-center shrink-0">
                <Lock className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[#F5F7FB] truncate">
                  {ach.title[language]}
                </h3>
                <p className="mt-1 text-xs text-[#8996A8] leading-relaxed">
                  {ach.description[language]}
                </p>
                <p className="mt-2 text-xs font-mono-num text-[#8996A8]">+{ach.xpReward} XP</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
