import React, { useEffect, useRef, useState } from 'react';
import { Download, RefreshCw, Trash2, Upload, Wifi } from 'lucide-react';
import { CATEGORY_LABELS, TRANSLATIONS } from '../data/i18n';
import type {
  AppRoute,
  GameCategory,
  Language,
  NightverseSaveBundle,
  PlayerProfile,
  PlayerProgress,
  PlayerSettings,
} from '../types';
import { buildExportBundle, parseImportBundle } from '../storage/db';
import { inspectServiceWorkerCaches, type CacheInspectionResult } from '../services/pwaCache';
import { PWAInstallButton } from '../components/PWAControls';

interface SettingsPageProps {
  language: Language;
  profile: PlayerProfile;
  settings: PlayerSettings;
  progress: PlayerProgress;
  onUpdateSettings: (next: PlayerSettings) => void;
  onImportBundle: (bundle: NightverseSaveBundle) => Promise<void>;
  onResetAll: () => Promise<void>;
  onNavigate: (route: AppRoute) => void;
}

const CATEGORIES: Array<GameCategory | 'ALL'> = [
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

export const SettingsPage: React.FC<SettingsPageProps> = ({
  language,
  profile,
  settings,
  progress,
  onUpdateSettings,
  onImportBundle,
  onResetAll,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language].settings;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importMsg, setImportMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [cacheInfo, setCacheInfo] = useState<CacheInspectionResult | null>(null);

  const refreshCacheStatus = async () => {
    const info = await inspectServiceWorkerCaches();
    setCacheInfo(info);
  };

  useEffect(() => {
    void refreshCacheStatus();
  }, []);

  const handleExport = () => {
    const bundle = buildExportBundle(profile, settings, progress);
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nightverse-save-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const parsed = parseImportBundle(text);
    if (!parsed) {
      setImportMsg({ ok: false, text: t.importError });
      return;
    }
    await onImportBundle(parsed);
    setImportMsg({ ok: true, text: t.importSuccess });
    e.target.value = '';
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#F5F7FB]">{t.title}</h1>
          <p className="mt-1 text-sm text-[#8996A8]">{t.subtitle}</p>
        </div>
        <PWAInstallButton language={language} />
      </div>

      {/* Language */}
      <section className="rounded-2xl bg-[#111827] border border-white/[0.08] p-5 space-y-3">
        <div>
          <h2 className="text-base font-semibold text-[#F5F7FB]">{t.languageTitle}</h2>
          <p className="text-xs text-[#8996A8] mt-0.5">{t.languageDesc}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 max-w-sm">
          {(
            [
              { code: 'id', label: 'Bahasa Indonesia' },
              { code: 'en', label: 'English' },
            ] as const
          ).map((opt) => {
            const active = settings.language === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => onUpdateSettings({ ...settings, language: opt.code })}
                className={`min-h-[44px] rounded-xl px-4 text-sm font-semibold border transition-colors ${
                  active
                    ? 'bg-[#6EB4FF] text-[#080D18] border-[#6EB4FF]'
                    : 'bg-[#172338] text-[#F5F7FB] border-white/10 hover:bg-[#1E2E4A]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Audio */}
      <section className="rounded-2xl bg-[#111827] border border-white/[0.08] p-5 space-y-4">
        <h2 className="text-base font-semibold text-[#F5F7FB]">{t.audioTitle}</h2>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="master-vol" className="text-[#F5F7FB]">
                {t.masterVol}
              </label>
              <span className="font-mono-num text-[#8996A8]">
                {Math.round(settings.masterVolume * 100)}%
              </span>
            </div>
            <input
              id="master-vol"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.masterVolume}
              onChange={(e) =>
                onUpdateSettings({ ...settings, masterVolume: Number(e.target.value) })
              }
              className="w-full accent-[#6EB4FF]"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="music-vol" className="text-[#F5F7FB]">
                {t.musicVol}
              </label>
              <span className="font-mono-num text-[#8996A8]">
                {Math.round(settings.musicVolume * 100)}%
              </span>
            </div>
            <input
              id="music-vol"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.musicVolume}
              onChange={(e) =>
                onUpdateSettings({ ...settings, musicVolume: Number(e.target.value) })
              }
              className="w-full accent-[#A78BFA]"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="sfx-vol" className="text-[#F5F7FB]">
                {t.sfxVol}
              </label>
              <span className="font-mono-num text-[#8996A8]">
                {Math.round(settings.sfxVolume * 100)}%
              </span>
            </div>
            <input
              id="sfx-vol"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.sfxVolume}
              onChange={(e) =>
                onUpdateSettings({ ...settings, sfxVolume: Number(e.target.value) })
              }
              className="w-full accent-[#6EB4FF]"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <label className="flex items-center justify-between gap-3 flex-1 rounded-xl bg-[#172338] px-4 py-3 cursor-pointer">
              <span className="text-sm text-[#F5F7FB]">{t.muteAll}</span>
              <input
                type="checkbox"
                checked={settings.muted}
                onChange={(e) => onUpdateSettings({ ...settings, muted: e.target.checked })}
                className="w-5 h-5 accent-[#6EB4FF]"
              />
            </label>
            <label className="flex items-center justify-between gap-3 flex-1 rounded-xl bg-[#172338] px-4 py-3 cursor-pointer">
              <span className="text-sm text-[#F5F7FB]">{t.ambientToggle}</span>
              <input
                type="checkbox"
                checked={settings.ambientMusicEnabled}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, ambientMusicEnabled: e.target.checked })
                }
                className="w-5 h-5 accent-[#A78BFA]"
              />
            </label>
          </div>
        </div>
      </section>

      {/* Device Preferences */}
      <section className="rounded-2xl bg-[#111827] border border-white/[0.08] p-5 space-y-4">
        <h2 className="text-base font-semibold text-[#F5F7FB]">{t.prefsTitle}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex items-center justify-between gap-3 rounded-xl bg-[#172338] px-4 py-3 cursor-pointer">
            <span className="text-sm text-[#F5F7FB]">{t.vibration}</span>
            <input
              type="checkbox"
              checked={settings.vibration}
              onChange={(e) => onUpdateSettings({ ...settings, vibration: e.target.checked })}
              className="w-5 h-5 accent-[#6EB4FF]"
            />
          </label>
          <label className="flex items-center justify-between gap-3 rounded-xl bg-[#172338] px-4 py-3 cursor-pointer">
            <span className="text-sm text-[#F5F7FB]">{t.reducedMotion}</span>
            <input
              type="checkbox"
              checked={settings.reducedMotion}
              onChange={(e) => onUpdateSettings({ ...settings, reducedMotion: e.target.checked })}
              className="w-5 h-5 accent-[#6EB4FF]"
            />
          </label>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="default-qp-cat" className="block text-xs text-[#8996A8]">
            {t.quickPlayPref}
          </label>
          <select
            id="default-qp-cat"
            value={settings.quickPlayCategory}
            onChange={(e) =>
              onUpdateSettings({
                ...settings,
                quickPlayCategory: e.target.value as GameCategory | 'ALL',
              })
            }
            className="w-full sm:w-64 min-h-[44px] rounded-xl bg-[#172338] border border-white/10 px-3 text-sm text-[#F5F7FB]"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c === 'ALL'
                  ? TRANSLATIONS[language].home.allCategories
                  : CATEGORY_LABELS[c][language]}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Cache & Offline */}
      <section className="rounded-2xl bg-[#111827] border border-white/[0.08] p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#F5F7FB]">{t.cacheTitle}</h2>
            <p className="text-xs text-[#8996A8] mt-0.5">{t.cacheDesc}</p>
          </div>
          <span className="text-sm font-mono-num text-[#6EB4FF]">
            {cacheInfo ? `${cacheInfo.totalEntries}` : '—'}
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => void refreshCacheStatus()}
            className="min-h-[44px] px-4 rounded-xl bg-[#172338] border border-white/10 text-xs font-semibold text-[#F5F7FB] hover:bg-[#1E2E4A] inline-flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4 text-[#6EB4FF]" />
            {t.refreshCache}
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'offline' })}
            className="min-h-[44px] px-4 rounded-xl bg-[#172338] border border-white/10 text-xs font-semibold text-[#F5F7FB] hover:bg-[#1E2E4A] inline-flex items-center gap-2"
          >
            <Wifi className="w-4 h-4 text-[#4ADE80]" />
            {t.openOfflinePage}
          </button>
        </div>
      </section>

      {/* Export / Import / Reset */}
      <section className="rounded-2xl bg-[#111827] border border-white/[0.08] p-5 space-y-4">
        <h2 className="text-base font-semibold text-[#F5F7FB]">{t.dataTitle}</h2>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="min-h-[44px] px-4 rounded-xl bg-[#172338] border border-white/10 text-xs font-semibold text-[#F5F7FB] hover:bg-[#1E2E4A] inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-[#6EB4FF]" />
            {t.exportSave}
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[44px] px-4 rounded-xl bg-[#172338] border border-white/10 text-xs font-semibold text-[#F5F7FB] hover:bg-[#1E2E4A] inline-flex items-center gap-2"
          >
            <Upload className="w-4 h-4 text-[#A78BFA]" />
            {t.importSave}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={(e) => void handleImportFile(e)}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="min-h-[44px] px-4 rounded-xl bg-rose-500/10 border border-rose-400/30 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 inline-flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            {t.resetProgress}
          </button>
        </div>

        {importMsg && (
          <p className={`text-xs ${importMsg.ok ? 'text-[#4ADE80]' : 'text-rose-400'}`}>
            {importMsg.text}
          </p>
        )}
      </section>

      {/* About */}
      <section className="rounded-2xl bg-[#111827] border border-white/[0.08] p-5 space-y-2">
        <h2 className="text-base font-semibold text-[#F5F7FB]">{t.aboutTitle}</h2>
        <p className="text-sm text-[#8996A8] leading-relaxed">{t.aboutDesc}</p>
      </section>

      {confirmResetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-[#111827] border border-white/10 p-6 space-y-4">
            <h3 className="text-lg font-semibold text-[#F5F7FB]">{t.resetConfirmTitle}</h3>
            <p className="text-sm text-[#8996A8] leading-relaxed">{t.resetConfirmDesc}</p>
            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="flex-1 min-h-[44px] rounded-xl bg-[#172338] text-sm font-medium text-[#F5F7FB]"
              >
                {t.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  void onResetAll().then(() => setConfirmResetOpen(false));
                }}
                className="flex-1 min-h-[44px] rounded-xl bg-rose-500 text-white text-sm font-semibold hover:bg-rose-600"
              >
                {t.confirmReset}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
