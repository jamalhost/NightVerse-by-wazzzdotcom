import React from 'react';
import { Award, Gamepad2, Home, Settings, Sparkles, User } from 'lucide-react';
import { TRANSLATIONS } from '../data/i18n';
import type { AppRoute, Language } from '../types';
import { NightverseLogoMark } from '../components/AvatarArt';
import { OfflineStatusBanner } from '../components/PWAControls';

interface AppShellProps {
  route: AppRoute;
  language: Language;
  onNavigate: (route: AppRoute) => void;
  onQuickPlay: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  route,
  language,
  onNavigate,
  onQuickPlay,
  children,
}) => {
  const t = TRANSLATIONS[language];
  const isPlaying = route.page === 'play';

  if (isPlaying) {
    return <div className="min-h-screen bg-[#080D18] text-[#F5F7FB]">{children}</div>;
  }

  const navItems: Array<{ id: AppRoute['page']; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'games', label: t.nav.games },
    { id: 'achievements', label: t.nav.achievements },
    { id: 'profile', label: t.nav.profile },
    { id: 'settings', label: t.nav.settings },
  ];

  const goPage = (page: AppRoute['page']) => {
    if (page === 'games') onNavigate({ page: 'games', category: 'ALL' });
    else if (page === 'home') onNavigate({ page: 'home' });
    else if (page === 'achievements') onNavigate({ page: 'achievements' });
    else if (page === 'profile') onNavigate({ page: 'profile' });
    else if (page === 'settings') onNavigate({ page: 'settings' });
    else if (page === 'offline') onNavigate({ page: 'offline' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#080D18] text-[#F5F7FB]">
      <OfflineStatusBanner
        language={language}
        onOpenOfflinePage={() => onNavigate({ page: 'offline' })}
      />

      {/* Top Navigation Bar: strict 3-zone contract on desktop, compact 52px bar on mobile */}
      <header className="sticky top-0 z-30 h-[52px] md:h-16 bg-[#080D18]/92 backdrop-blur-md border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto h-full px-4 md:px-6 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6EB4FF]"
          >
            <NightverseLogoMark className="w-7 h-7" />
            <span className="text-base md:text-lg font-bold tracking-[0.12em] text-[#F5F7FB]">
              {t.brand}
            </span>
          </button>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active =
                route.page === item.id ||
                (item.id === 'games' && route.page === 'details');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goPage(item.id)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    active
                      ? 'text-[#F5F7FB] border-[#6EB4FF]'
                      : 'text-[#8996A8] border-transparent hover:text-[#F5F7FB]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'settings' })}
              aria-label={t.nav.settings}
              className="md:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#8996A8] hover:text-[#F5F7FB]"
            >
              <Settings className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onQuickPlay}
              className="inline-flex items-center gap-1.5 px-3.5 md:px-4 py-2 min-h-[40px] rounded-xl bg-[#6EB4FF] text-[#080D18] text-xs md:text-sm font-semibold hover:bg-[#8AC3FF] transition-colors whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.nav.quickPlay}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 pt-5 pb-24 md:pb-12">
        {children}
      </main>

      {/* Mobile Bottom Navigation Bar (4 items, 64px height) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 pb-safe bg-[#111827]/95 backdrop-blur-md border-t border-white/[0.08]"
      >
        <div className="grid grid-cols-4 h-full">
          {[
            { id: 'home' as const, label: t.nav.home, Icon: Home },
            { id: 'games' as const, label: t.nav.games, Icon: Gamepad2 },
            { id: 'achievements' as const, label: t.nav.achievements, Icon: Award },
            { id: 'profile' as const, label: t.nav.profile, Icon: User },
          ].map(({ id, label, Icon }) => {
            const active =
              route.page === id || (id === 'games' && route.page === 'details');
            return (
              <button
                key={id}
                type="button"
                onClick={() => goPage(id)}
                className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                  active ? 'text-[#6EB4FF]' : 'text-[#8996A8] hover:text-[#F5F7FB]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-medium leading-none">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
