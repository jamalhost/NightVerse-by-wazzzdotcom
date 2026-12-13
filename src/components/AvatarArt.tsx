import React from 'react';
import { AVATAR_OPTIONS } from '../data/avatars';

export const NightverseLogoMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
    <rect width="40" height="40" rx="11" fill="#172338" stroke="#6EB4FF" strokeOpacity="0.35" strokeWidth="1.5" />
    <path
      d="M24.5 11.2A9.2 9.2 0 1 0 30.8 25a7.4 7.4 0 0 1-6.3-13.8Z"
      fill="#6EB4FF"
    />
    <circle cx="27.5" cy="14" r="1.6" fill="#A78BFA" />
    <circle cx="29.5" cy="19" r="1.1" fill="#F5F7FB" fillOpacity="0.85" />
  </svg>
);

export const AvatarArt: React.FC<{ avatarId: string; className?: string }> = ({
  avatarId,
  className = 'w-12 h-12',
}) => {
  const meta = AVATAR_OPTIONS.find((a) => a.id === avatarId) ?? AVATAR_OPTIONS[0];
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill={meta.bg} stroke={meta.accent} strokeOpacity="0.4" strokeWidth="1.5" />
      {meta.id === 'crescent' && (
        <>
          <path d="M27.5 13a11 11 0 1 0 7.5 16.5A8.8 8.8 0 0 1 27.5 13Z" fill={meta.accent} />
          <circle cx="32" cy="16" r="2" fill="#A78BFA" />
        </>
      )}
      {meta.id === 'owl' && (
        <>
          <ellipse cx="24" cy="26" rx="11" ry="12" fill={meta.accent} fillOpacity="0.22" stroke={meta.accent} strokeWidth="2" />
          <circle cx="19.5" cy="22" r="3.2" fill="#F5F7FB" />
          <circle cx="28.5" cy="22" r="3.2" fill="#F5F7FB" />
          <circle cx="19.5" cy="22" r="1.4" fill="#080D18" />
          <circle cx="28.5" cy="22" r="1.4" fill="#080D18" />
          <path d="M22.5 26.5L24 29l1.5-2.5h-3Z" fill="#F59E0B" />
        </>
      )}
      {meta.id === 'cat' && (
        <>
          <path d="M14 19l3-7 5 4h4l5-4 3 7v11a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8V19Z" fill={meta.accent} fillOpacity="0.24" stroke={meta.accent} strokeWidth="2" />
          <circle cx="20" cy="24" r="1.8" fill="#F5F7FB" />
          <circle cx="28" cy="24" r="1.8" fill="#F5F7FB" />
          <path d="M22.5 28.5c1 1 2 1 3 0" stroke="#F5F7FB" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {meta.id === 'fox' && (
        <>
          <path d="M13 17l5-5 6 5 6-5 5 5-3 14-8 6-8-6-3-14Z" fill={meta.accent} fillOpacity="0.25" stroke={meta.accent} strokeWidth="2" />
          <circle cx="20" cy="24" r="1.7" fill="#F5F7FB" />
          <circle cx="28" cy="24" r="1.7" fill="#F5F7FB" />
          <circle cx="24" cy="30" r="1.8" fill="#F5F7FB" />
        </>
      )}
      {meta.id === 'lantern' && (
        <>
          <rect x="17" y="16" width="14" height="18" rx="4" fill={meta.accent} fillOpacity="0.22" stroke={meta.accent} strokeWidth="2" />
          <path d="M20 16v-3a4 4 0 0 1 8 0v3" stroke={meta.accent} strokeWidth="2" />
          <circle cx="24" cy="25" r="3.5" fill="#FCD34D" />
        </>
      )}
      {meta.id === 'star' && (
        <path
          d="M24 11l3.6 7.8 8.4 1.1-6.2 5.8 1.6 8.3L24 30l-7.4 4 1.6-8.3-6.2-5.8 8.4-1.1L24 11Z"
          fill={meta.accent}
          fillOpacity="0.3"
          stroke={meta.accent}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {meta.id === 'ghost' && (
        <>
          <path d="M15 35V23a9 9 0 0 1 18 0v12l-3-2.5-3 2.5-3-2.5-3 2.5-3-2.5-3 2.5Z" fill={meta.accent} fillOpacity="0.24" stroke={meta.accent} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="21" cy="23" r="1.7" fill="#F5F7FB" />
          <circle cx="27" cy="23" r="1.7" fill="#F5F7FB" />
        </>
      )}
      {meta.id === 'compass' && (
        <>
          <circle cx="24" cy="24" r="11" stroke={meta.accent} strokeWidth="2" fill={meta.accent} fillOpacity="0.16" />
          <path d="M28 20l-2.5 6.5L19 29l2.5-6.5L28 20Z" fill={meta.accent} />
        </>
      )}
    </svg>
  );
};
