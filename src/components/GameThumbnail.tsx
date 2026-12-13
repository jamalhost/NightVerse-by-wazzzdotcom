import React, { useState } from 'react';
import type { GameDefinition } from '../types';

interface GameThumbnailProps {
  game: GameDefinition;
  className?: string;
}

const GameSvgArtwork: React.FC<{ game: GameDefinition }> = ({ game }) => {
  const accent = game.accentColor || '#6EB4FF';

  switch (game.id) {
    case 'snake':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0D1526" />
          <path d="M56 132h72V84h72v36h48" stroke={accent} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="252" cy="120" r="9" fill="#F5F7FB" />
          <circle cx="244" cy="64" r="9" fill="#A78BFA" />
          <circle cx="112" cy="52" r="2" fill="#F5F7FB" fillOpacity="0.4" />
          <circle cx="70" cy="40" r="1.5" fill="#F5F7FB" fillOpacity="0.3" />
        </svg>
      );
    case 'pong':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0E1426" />
          <line x1="160" y1="20" x2="160" y2="180" stroke="#8996A8" strokeOpacity="0.28" strokeDasharray="6 8" strokeWidth="3" />
          <rect x="34" y="64" width="12" height="58" rx="6" fill="#6EB4FF" />
          <rect x="274" y="84" width="12" height="58" rx="6" fill="#A78BFA" />
          <circle cx="184" cy="92" r="9" fill="#F5F7FB" />
        </svg>
      );
    case 'breakout':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0B1323" />
          {[0, 1, 2, 3, 4].map((c) => (
            <React.Fragment key={c}>
              <rect x={36 + c * 51} y="34" width="44" height="14" rx="4" fill="#6EB4FF" fillOpacity="0.88" />
              <rect x={36 + c * 51} y="54" width="44" height="14" rx="4" fill="#A78BFA" fillOpacity="0.8" />
              {c !== 2 && <rect x={36 + c * 51} y="74" width="44" height="14" rx="4" fill="#4ADE80" fillOpacity="0.72" />}
            </React.Fragment>
          ))}
          <rect x="114" y="164" width="92" height="10" rx="5" fill="#F5F7FB" />
          <circle cx="164" cy="126" r="8" fill="#6EB4FF" />
        </svg>
      );
    case '2048':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0E1729" />
          <rect x="86" y="26" width="148" height="148" rx="14" fill="#172338" stroke="#6EB4FF" strokeOpacity="0.25" />
          <rect x="98" y="38" width="58" height="58" rx="8" fill="#233759" />
          <rect x="164" y="38" width="58" height="58" rx="8" fill="#6EB4FF" fillOpacity="0.25" />
          <rect x="98" y="104" width="58" height="58" rx="8" fill="#A78BFA" fillOpacity="0.3" />
          <rect x="164" y="104" width="58" height="58" rx="8" fill="#6EB4FF" />
          <text x="127" y="73" textAnchor="middle" fill="#F5F7FB" fontSize="18" fontWeight="700">64</text>
          <text x="193" y="73" textAnchor="middle" fill="#6EB4FF" fontSize="18" fontWeight="700">512</text>
          <text x="127" y="139" textAnchor="middle" fill="#E9D5FF" fontSize="16" fontWeight="700">1024</text>
          <text x="193" y="139" textAnchor="middle" fill="#080D18" fontSize="16" fontWeight="800">2048</text>
        </svg>
      );
    case 'memory-match':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0E1528" />
          <rect x="64" y="38" width="54" height="58" rx="10" fill="#1D2B44" stroke="#6EB4FF" strokeOpacity="0.4" />
          <rect x="133" y="38" width="54" height="58" rx="10" fill="#243554" stroke="#A78BFA" strokeWidth="2" />
          <rect x="202" y="38" width="54" height="58" rx="10" fill="#1D2B44" stroke="#6EB4FF" strokeOpacity="0.4" />
          <rect x="98" y="106" width="54" height="58" rx="10" fill="#243554" stroke="#A78BFA" strokeWidth="2" />
          <rect x="168" y="106" width="54" height="58" rx="10" fill="#1D2B44" stroke="#6EB4FF" strokeOpacity="0.4" />
          <circle cx="160" cy="67" r="11" fill="#A78BFA" />
          <circle cx="125" cy="135" r="11" fill="#A78BFA" />
        </svg>
      );
    case 'sudoku':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0D1526" />
          <rect x="94" y="34" width="132" height="132" rx="10" fill="#172338" stroke="#6EB4FF" strokeOpacity="0.35" strokeWidth="2" />
          <line x1="138" y1="34" x2="138" y2="166" stroke="#6EB4FF" strokeOpacity="0.3" strokeWidth="2" />
          <line x1="182" y1="34" x2="182" y2="166" stroke="#6EB4FF" strokeOpacity="0.3" strokeWidth="2" />
          <line x1="94" y1="78" x2="226" y2="78" stroke="#6EB4FF" strokeOpacity="0.3" strokeWidth="2" />
          <line x1="94" y1="122" x2="226" y2="122" stroke="#6EB4FF" strokeOpacity="0.3" strokeWidth="2" />
          <text x="116" y="62" textAnchor="middle" fill="#F5F7FB" fontSize="18" fontWeight="700">5</text>
          <text x="160" y="106" textAnchor="middle" fill="#6EB4FF" fontSize="18" fontWeight="700">9</text>
          <text x="204" y="150" textAnchor="middle" fill="#4ADE80" fontSize="18" fontWeight="700">7</text>
        </svg>
      );
    case 'sliding-puzzle':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0D1625" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const r = Math.floor(i / 3);
            const c = i % 3;
            return (
              <g key={i}>
                <rect x={96 + c * 44} y={36 + r * 44} width="38" height="38" rx="8" fill={i === 7 ? '#4ADE80' : '#1E2E4A'} fillOpacity={i === 7 ? 0.28 : 1} stroke="#4ADE80" strokeOpacity="0.35" />
                <text x={115 + c * 44} y={61 + r * 44} textAnchor="middle" fill="#F5F7FB" fontSize="16" fontWeight="700">{i + 1}</text>
              </g>
            );
          })}
        </svg>
      );
    case 'tic-tac-toe':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0E1526" />
          <line x1="136" y1="36" x2="136" y2="164" stroke="#8996A8" strokeOpacity="0.4" strokeWidth="3" />
          <line x1="184" y1="36" x2="184" y2="164" stroke="#8996A8" strokeOpacity="0.4" strokeWidth="3" />
          <line x1="92" y1="78" x2="228" y2="78" stroke="#8996A8" strokeOpacity="0.4" strokeWidth="3" />
          <line x1="92" y1="122" x2="228" y2="122" stroke="#8996A8" strokeOpacity="0.4" strokeWidth="3" />
          <path d="M104 48l20 20m0-20l-20 20" stroke="#6EB4FF" strokeWidth="4" strokeLinecap="round" />
          <circle cx="160" cy="100" r="12" stroke="#A78BFA" strokeWidth="4" fill="none" />
          <path d="M196 134l20 20m0-20l-20 20" stroke="#6EB4FF" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'reaction-test':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0C1724" />
          <circle cx="160" cy="100" r="56" fill="#4ADE80" fillOpacity="0.14" stroke="#4ADE80" strokeWidth="2.5" />
          <path d="M166 64l-22 38h18l-8 34 26-42h-18l4-30Z" fill="#4ADE80" />
        </svg>
      );
    case 'number-guess':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#101528" />
          <rect x="76" y="48" width="168" height="104" rx="16" fill="#172338" stroke="#A78BFA" strokeOpacity="0.35" strokeWidth="2" />
          <text x="160" y="114" textAnchor="middle" fill="#A78BFA" fontSize="42" fontWeight="700">42?</text>
        </svg>
      );
    case 'word-guess':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0D1526" />
          {['N', 'I', 'G', 'H', 'T'].map((ch, idx) => (
            <g key={ch}>
              <rect
                x={46 + idx * 46}
                y="76"
                width="40"
                height="48"
                rx="8"
                fill={idx === 1 || idx === 4 ? '#4ADE80' : idx === 2 ? '#A78BFA' : '#1E2D47'}
                fillOpacity={idx === 1 || idx === 4 ? 0.25 : idx === 2 ? 0.3 : 1}
                stroke={idx === 1 || idx === 4 ? '#4ADE80' : '#6EB4FF'}
                strokeOpacity="0.5"
              />
              <text x={66 + idx * 46} y="106" textAnchor="middle" fill="#F5F7FB" fontSize="18" fontWeight="700">{ch}</text>
            </g>
          ))}
        </svg>
      );
    case 'starlight-connect':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#091020" />
          <path d="M68 128L124 72L178 106L238 56L262 124" stroke="#A78BFA" strokeWidth="2.5" strokeDasharray="4 4" fill="none" />
          {[
            [68, 128],
            [124, 72],
            [178, 106],
            [238, 56],
            [262, 124],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="10" fill="#A78BFA" fillOpacity="0.22" />
              <circle cx={cx} cy={cy} r="4.5" fill="#F5F7FB" />
            </g>
          ))}
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#111B2E" />
          <circle cx="160" cy="100" r="44" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="2" />
          <path d="M148 84l32 16-32 16V84Z" fill={accent} />
        </svg>
      );
  }
};

export const GameThumbnail: React.FC<GameThumbnailProps> = ({ game, className = 'aspect-[16/10]' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#0E1525] ${className}`}>
      {game.coverImage && !imgFailed ? (
        <>
          <img
            src={game.coverImage}
            alt={game.title.en}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080D18]/80 via-[#080D18]/20 to-transparent" />
        </>
      ) : (
        <GameSvgArtwork game={game} />
      )}
    </div>
  );
};
