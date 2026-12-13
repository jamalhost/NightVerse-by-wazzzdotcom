import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isIOS,
    install,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return isOnline;
}

export interface CacheInspectionResult {
  supported: boolean;
  cacheNames: string[];
  totalEntries: number;
  appShellCached: boolean;
  cachedUrls: string[];
}

export async function inspectServiceWorkerCaches(): Promise<CacheInspectionResult> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    return {
      supported: false,
      cacheNames: [],
      totalEntries: 0,
      appShellCached: false,
      cachedUrls: [],
    };
  }

  try {
    const names = await caches.keys();
    const urls: string[] = [];
    for (const name of names) {
      const cache = await caches.open(name);
      const keys = await cache.keys();
      for (const req of keys) {
        urls.push(req.url);
      }
    }
    const appShellCached = urls.some(
      (u) => u.endsWith('/') || u.includes('index.html') || u.includes('/assets/') || u.includes('/src/main')
    );
    return {
      supported: true,
      cacheNames: names,
      totalEntries: urls.length,
      appShellCached,
      cachedUrls: urls,
    };
  } catch {
    return {
      supported: true,
      cacheNames: [],
      totalEntries: 0,
      appShellCached: false,
      cachedUrls: [],
    };
  }
}

export function isGameOfflineReady(gameCoverImage: string | undefined, cacheInfo: CacheInspectionResult): boolean {
  if (!cacheInfo.appShellCached) return false;
  if (!gameCoverImage) return true;
  return cacheInfo.cachedUrls.some((u) => u.includes(gameCoverImage));
}
