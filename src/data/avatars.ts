export interface AvatarOption {
  id: string;
  label: { id: string; en: string };
  bg: string;
  accent: string;
}

export const AVATAR_OPTIONS: AvatarOption[] = [
  { id: 'crescent', label: { id: 'Bulan Sabit', en: 'Crescent' }, bg: '#172338', accent: '#6EB4FF' },
  { id: 'owl', label: { id: 'Burung Hantu', en: 'Night Owl' }, bg: '#1E1B3A', accent: '#A78BFA' },
  { id: 'cat', label: { id: 'Kucing Malam', en: 'Midnight Cat' }, bg: '#162436', accent: '#6EB4FF' },
  { id: 'fox', label: { id: 'Rubah Senja', en: 'Dusk Fox' }, bg: '#251D31', accent: '#F59E0B' },
  { id: 'lantern', label: { id: 'Lentera', en: 'Lantern' }, bg: '#13262E', accent: '#4ADE80' },
  { id: 'star', label: { id: 'Bintang Utara', en: 'North Star' }, bg: '#1B223C', accent: '#93C5FD' },
  { id: 'ghost', label: { id: 'Roh Tenang', en: 'Cozy Spirit' }, bg: '#1A2033', accent: '#C4B5FD' },
  { id: 'compass', label: { id: 'Kompas', en: 'Compass' }, bg: '#152534', accent: '#4ADE80' },
];
