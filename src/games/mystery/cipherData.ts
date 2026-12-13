import type { Language } from '../../types';

export interface CipherCase {
  id: string;
  level: number;
  title: Record<Language, string>;
  brief: Record<Language, string>;
  shift: number; // Caesar forward shift used to encode plaintext
  plaintext: Record<Language, string>;
  hint: Record<Language, string>;
}

export const CIPHER_CASES: CipherCase[] = [
  {
    id: 'cip-1',
    level: 1,
    title: { id: 'Kasus 1 · Sinyal Mercusuar', en: 'Case 1 · Lighthouse Signal' },
    brief: {
      id: 'Menara utara mengirim pesan singkat dengan pergeseran alfabet tetap.',
      en: 'The northern tower transmitted a short beacon using a uniform alphabet shift.',
    },
    shift: 3,
    plaintext: { id: 'BULAN', en: 'LUNAR' },
    hint: { id: 'Geser mundur 3 huruf di alfabet (mis. E → B).', en: 'Shift backward by 3 letters (e.g., O → L).' },
  },
  {
    id: 'cip-2',
    level: 2,
    title: { id: 'Kasus 2 · Gerbang Stasiun', en: 'Case 2 · Station Gate' },
    brief: {
      id: 'Kode loker kereta terakhir malam ini tertinggal di meja petugas.',
      en: 'The last midnight train locker code was scribbled on the station desk.',
    },
    shift: 5,
    plaintext: { id: 'MALAM', en: 'NIGHT' },
    hint: { id: 'Pergeseran maju +5 digunakan untuk menyandikan kata.', en: 'A +5 forward shift was used to encode the word.' },
  },
  {
    id: 'cip-3',
    level: 3,
    title: { id: 'Kasus 3 · Arsip Observatorium', en: 'Case 3 · Observatory Vault' },
    brief: {
      id: 'Kubah teleskop hanya membuka kunci saat kata sandi rasi dimasukkan.',
      en: 'The telescope dome unlocks only when the constellation passcode is restored.',
    },
    shift: 7,
    plaintext: { id: 'ORION', en: 'ORION' },
    hint: { id: 'Huruf pertama kode asli adalah O. Coba geser 7 langkah.', en: 'The first true letter is O. Try shifting 7 steps.' },
  },
  {
    id: 'cip-4',
    level: 4,
    title: { id: 'Kasus 4 · Catatan Dermaga', en: 'Case 4 · Pier Ledger' },
    brief: {
      id: 'Kapten kapal menyembunyikan nama muatan di buku catatan malam.',
      en: 'The harbor captain concealed the cargo name inside the night log.',
    },
    shift: 11,
    plaintext: { id: 'PERAK', en: 'PEARL' },
    hint: { id: 'Setiap huruf digeser +11 dari posisi aslinya.', en: 'Each letter was shifted +11 from its original spot.' },
  },
  {
    id: 'cip-5',
    level: 5,
    title: { id: 'Kasus 5 · Frekuensi Hantu', en: 'Case 5 · Phantom Wave' },
    brief: {
      id: 'Siaran radio pukul 02.00 mengulang satu kata kunci rahasia.',
      en: 'A 2:00 AM shortwave broadcast repeats a single encrypted keyword.',
    },
    shift: 13,
    plaintext: { id: 'KABUT', en: 'GHOST' },
    hint: { id: 'Ini sandi ROT13 klasik (geser 13 huruf).', en: 'Classic ROT13 cipher (13-letter shift).' },
  },
  {
    id: 'cip-6',
    level: 6,
    title: { id: 'Kasus 6 · Segel Kosmos', en: 'Case 6 · Cosmos Seal' },
    brief: {
      id: 'Pesan terakhir pengawas malam memerlukan dekode dua kata sekaligus.',
      en: 'The night watchman’s final vault note uses a steeper shift.',
    },
    shift: 19,
    plaintext: { id: 'BINTANG', en: 'STARSKY' },
    hint: { id: 'Geser +19 saat enkripsi — mundur 19 (atau maju +7) untuk membuka.', en: 'Encoded with +19 shift — shift backward 19 (or +7 forward).' },
  },
];

export function caesarShiftText(text: string, shift: number): string {
  const norm = ((shift % 26) + 26) % 26;
  return text
    .toUpperCase()
    .split('')
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        return String.fromCharCode(((code - 65 + norm) % 26) + 65);
      }
      return ch;
    })
    .join('');
}
