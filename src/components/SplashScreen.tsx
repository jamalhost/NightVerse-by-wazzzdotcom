import React, { useEffect, useState } from 'react';
import { NightverseLogoMark } from './AvatarArt';
import { TRANSLATIONS } from '../data/i18n';
import type { Language } from '../types';

interface SplashScreenProps {
  language: Language;
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ language, onFinish }) => {
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    const t1 = setTimeout(() => setProgress(62), 160);
    const t2 = setTimeout(() => setProgress(100), 420);
    const t3 = setTimeout(onFinish, 750);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onFinish]);

  return (
    <div
      data-testid="splash-screen"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080D18] px-6 text-center"
    >
      <div className="flex flex-col items-center max-w-xs w-full">
        <NightverseLogoMark className="w-16 h-16 mb-5" />
        <h1 className="text-2xl font-bold tracking-[0.18em] text-[#F5F7FB]">NIGHTVERSE</h1>
        <p className="mt-2 text-xs tracking-wider text-[#8996A8]">
          {TRANSLATIONS[language].tagline}
        </p>

        <div className="mt-8 w-44 h-1.5 rounded-full bg-[#172338] overflow-hidden">
          <div
            className="h-full bg-[#6EB4FF] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <button
          type="button"
          onClick={onFinish}
          className="mt-6 text-xs text-[#8996A8] hover:text-[#F5F7FB] transition-colors min-h-[36px] px-3"
        >
          {language === 'id' ? 'Lewati' : 'Skip'}
        </button>
      </div>
    </div>
  );
};
