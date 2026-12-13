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
    case 'star-dodge':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#091020" />
          <line x1="92" y1="20" x2="92" y2="180" stroke="#6EB4FF" strokeOpacity="0.18" strokeDasharray="6 6" />
          <circle cx="92" cy="64" r="14" fill="#FB7185" fillOpacity="0.85" />
          <circle cx="228" cy="96" r="18" fill="#A78BFA" fillOpacity="0.78" />
          <polygon points="160,44 168,58 184,60 172,71 175,86 160,78 145,86 148,71 136,60 152,58" fill="#4ADE80" fillOpacity="0.85" />
          <polygon points="160,128 180,168 160,158 140,168" fill="#6EB4FF" />
        </svg>
      );
    case 'minesweeper':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0B1324" />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => {
              const x = 92 + c * 35;
              const y = 32 + r * 35;
              const revealed = (r === 1 && c === 1) || (r === 1 && c === 2) || (r === 2 && c === 1);
              return (
                <rect
                  key={`${r}-${c}`}
                  x={x}
                  y={y}
                  width="31"
                  height="31"
                  rx="6"
                  fill={revealed ? '#111827' : '#1E2E4A'}
                  stroke="#6EB4FF"
                  strokeOpacity={revealed ? 0.25 : 0.45}
                />
              );
            })
          )}
          <text x="142" y="88" textAnchor="middle" fill="#6EB4FF" fontSize="15" fontWeight="700">1</text>
          <text x="177" y="88" textAnchor="middle" fill="#4ADE80" fontSize="15" fontWeight="700">2</text>
          <path d="M174 106v18m0-18l14 5-14 5" stroke="#FB7185" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'lights-out':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0D1426" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => {
              const lit = (r === 1 && c === 1) || (r === 0 && c === 1) || (r === 1 && c === 0) || (r === 1 && c === 2) || (r === 2 && c === 1);
              return (
                <rect
                  key={`${r}-${c}`}
                  x={102 + c * 40}
                  y={42 + r * 40}
                  width="34"
                  height="34"
                  rx="8"
                  fill={lit ? '#A78BFA' : '#172338'}
                  fillOpacity={lit ? 0.85 : 1}
                  stroke={lit ? '#F5F7FB' : '#6EB4FF'}
                  strokeOpacity={lit ? 0.6 : 0.2}
                />
              );
            })
          )}
        </svg>
      );
    case 'dungeon-hop':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0B1322" />
          <rect x="74" y="34" width="172" height="132" rx="12" fill="#111827" stroke="#4ADE80" strokeOpacity="0.28" />
          <rect x="92" y="54" width="28" height="28" rx="6" fill="#1E2E4A" />
          <rect x="196" y="114" width="28" height="28" rx="6" fill="#4ADE80" fillOpacity="0.28" stroke="#4ADE80" />
          <circle cx="110" cy="128" r="11" fill="#6EB4FF" />
          <circle cx="164" cy="70" r="10" fill="#FB7185" />
          <circle cx="208" cy="70" r="7" fill="#FACC15" />
        </svg>
      );
    case 'zen-mandala':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0A1120" />
          <circle cx="160" cy="100" r="56" stroke="#A78BFA" strokeOpacity="0.28" strokeWidth="2" fill="none" />
          <circle cx="160" cy="100" r="22" fill="#A78BFA" fillOpacity="0.25" stroke="#A78BFA" />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const rad = ((i * 60 - 90) * Math.PI) / 180;
            const cx = 160 + Math.cos(rad) * 56;
            const cy = 100 + Math.sin(rad) * 56;
            return <circle key={i} cx={cx} cy={cy} r="13" fill={i % 2 === 0 ? '#6EB4FF' : '#A78BFA'} fillOpacity="0.85" />;
          })}
        </svg>
      );
    case 'midnight-trivia':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0E1428" />
          <rect x="64" y="38" width="192" height="46" rx="12" fill="#172338" stroke="#A78BFA" strokeOpacity="0.45" />
          <rect x="64" y="96" width="90" height="30" rx="8" fill="#4ADE80" fillOpacity="0.24" stroke="#4ADE80" />
          <rect x="166" y="96" width="90" height="30" rx="8" fill="#172338" stroke="#6EB4FF" strokeOpacity="0.3" />
          <rect x="64" y="134" width="90" height="30" rx="8" fill="#172338" stroke="#6EB4FF" strokeOpacity="0.3" />
          <rect x="166" y="134" width="90" height="30" rx="8" fill="#172338" stroke="#6EB4FF" strokeOpacity="0.3" />
          <text x="160" y="67" textAnchor="middle" fill="#F5F7FB" fontSize="18" fontWeight="700">? ? ?</text>
        </svg>
      );
    case 'color-match':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0B1324" />
          <circle cx="116" cy="76" r="26" fill="#6EB4FF" fillOpacity="0.85" />
          <circle cx="204" cy="76" r="26" fill="#A78BFA" fillOpacity="0.85" />
          <circle cx="116" cy="134" r="26" fill="#4ADE80" fillOpacity="0.85" />
          <circle cx="204" cy="134" r="26" fill="#FB7185" fillOpacity="0.85" />
          <text x="160" y="112" textAnchor="middle" fill="#F5F7FB" fontSize="20" fontWeight="800">CHROMA</text>
        </svg>
      );
    case 'orbit-dash':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#091020" />
          <circle cx="160" cy="100" r="74" stroke="#A78BFA" strokeOpacity="0.32" strokeWidth="2" fill="none" />
          <circle cx="160" cy="100" r="46" stroke="#6EB4FF" strokeOpacity="0.35" strokeWidth="2" fill="none" />
          <circle cx="160" cy="100" r="18" fill="#1E2E4A" stroke="#6EB4FF" strokeOpacity="0.5" />
          <circle cx="160" cy="26" r="8" fill="#F5F7FB" />
          <circle cx="222" cy="138" r="8" fill="#FB7185" />
          <circle cx="114" cy="100" r="7" fill="#4ADE80" />
        </svg>
      );
    case 'nonogram':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0D1526" />
          {[0, 1, 2, 3, 4].map((r) =>
            [0, 1, 2, 3, 4].map((c) => {
              const filled = (r === 2 || c === 2);
              return (
                <rect
                  key={`${r}-${c}`}
                  x={105 + c * 24}
                  y={42 + r * 24}
                  width="20"
                  height="20"
                  rx="4"
                  fill={filled ? '#6EB4FF' : '#172338'}
                />
              );
            })
          )}
        </svg>
      );
    case 'void-jumper':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#091122" />
          <rect x="64" y="148" width="76" height="10" rx="5" fill="#1E2E4A" stroke="#6EB4FF" />
          <rect x="166" y="108" width="76" height="10" rx="5" fill="#A78BFA" />
          <rect x="108" y="64" width="76" height="10" rx="5" fill="#1E2E4A" stroke="#4ADE80" />
          <circle cx="146" cy="46" r="10" fill="#6EB4FF" stroke="#F5F7FB" strokeWidth="2" />
        </svg>
      );
    case 'cipher-break':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0E1324" />
          <circle cx="160" cy="100" r="60" fill="#172338" stroke="#A78BFA" strokeOpacity="0.5" strokeWidth="2" />
          <circle cx="160" cy="100" r="38" fill="#080D18" stroke="#6EB4FF" strokeOpacity="0.4" strokeWidth="2" />
          <text x="160" y="106" textAnchor="middle" fill="#6EB4FF" fontSize="18" fontWeight="700">KEY</text>
        </svg>
      );
    case 'potion-lab':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#0B1522" />
          <path d="M142 42h36v26l34 62a16 16 0 0 1-14 24H122a16 16 0 0 1-14-24l34-62V42Z" fill="#172338" stroke="#4ADE80" strokeWidth="2.5" />
          <path d="M120 128h80l10 18a8 8 0 0 1-7 12h-86a8 8 0 0 1-7-12l10-18Z" fill="#4ADE80" fillOpacity="0.7" />
          <circle cx="148" cy="112" r="5" fill="#6EB4FF" />
          <circle cx="172" cy="102" r="4" fill="#A78BFA" />
        </svg>
      );
    case 'breath-lantern':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="200" fill="#091020" />
          <circle cx="160" cy="100" r="64" fill="#A78BFA" fillOpacity="0.12" stroke="#A78BFA" strokeOpacity="0.35" />
          <circle cx="160" cy="100" r="40" fill="#6EB4FF" fillOpacity="0.18" stroke="#6EB4FF" strokeOpacity="0.6" />
          <circle cx="160" cy="100" r="18" fill="#F5F7FB" fillOpacity="0.85" />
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
