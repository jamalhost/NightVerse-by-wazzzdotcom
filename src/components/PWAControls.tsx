import React, { useState } from 'react';
import { Download, RefreshCw, Smartphone, WifiOff } from 'lucide-react';
import { TRANSLATIONS } from '../data/i18n';
import type { Language } from '../types';
import { useOnlineStatus, usePWAInstall } from '../services/pwaCache';

export const PWAInstallButton: React.FC<{ language: Language }> = ({ language }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const t = TRANSLATIONS[language].pwa;

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#6EB4FF] text-[#080D18] text-sm font-semibold hover:bg-[#89C2FF] transition-colors whitespace-nowrap shrink-0"
      >
        <Download className="w-4 h-4" />
        {t.installBtn}
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#172338] border border-[#6EB4FF]/35 text-[#F5F7FB] text-sm font-medium hover:bg-[#1E2E49] transition-colors whitespace-nowrap shrink-0"
        >
          <Smartphone className="w-4 h-4 text-[#6EB4FF]" />
          {t.installIosBtn}
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          >
            <div className="w-full max-w-sm rounded-2xl bg-[#111827] border border-white/10 p-6 shadow-2xl">
              <h3 className="text-lg font-semibold text-[#F5F7FB]">{t.iosTitle}</h3>
              <ol className="mt-3 space-y-2 text-sm text-[#8996A8] list-decimal list-inside">
                <li>{t.iosStep1}</li>
                <li>{t.iosStep2}</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full min-h-[44px] rounded-xl bg-[#6EB4FF] text-[#080D18] text-sm font-semibold hover:bg-[#89C2FF] transition-colors"
              >
                {t.close}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineStatusBanner: React.FC<{
  language: Language;
  onOpenOfflinePage: () => void;
}> = ({ language, onOpenOfflinePage }) => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  const label = language === 'id' ? 'Sedang Offline · Lihat Game Tersimpan' : 'Offline Mode · View Cached Games';

  return (
    <div className="bg-[#172338] border-b border-[#A78BFA]/30 px-4 py-2 text-xs text-[#F5F7FB]">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <WifiOff className="w-4 h-4 text-[#A78BFA] shrink-0" />
          <span className="truncate">{label}</span>
        </div>
        <button
          type="button"
          onClick={onOpenOfflinePage}
          className="text-[#6EB4FF] font-semibold hover:underline whitespace-nowrap shrink-0"
        >
          {TRANSLATIONS[language].nav.offline}
        </button>
      </div>
    </div>
  );
};

export const SWUpdateBanner: React.FC<{
  language: Language;
  visible: boolean;
  onUpdate: () => void;
}> = ({ language, visible, onUpdate }) => {
  if (!visible) return null;
  const t = TRANSLATIONS[language].pwa;
  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 z-50 max-w-xs rounded-2xl bg-[#172338] border border-[#6EB4FF]/40 p-4 shadow-2xl">
      <div className="flex items-start gap-3">
        <RefreshCw className="w-5 h-5 text-[#6EB4FF] shrink-0 mt-0.5" />
        <div className="space-y-2">
          <div>
            <p className="text-sm font-semibold text-[#F5F7FB]">{t.updateTitle}</p>
            <p className="text-xs text-[#8996A8]">{t.updateDesc}</p>
          </div>
          <button
            type="button"
            onClick={onUpdate}
            className="px-3.5 py-2 rounded-lg bg-[#6EB4FF] text-[#080D18] text-xs font-semibold hover:bg-[#89C2FF] transition-colors"
          >
            {t.updateBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
