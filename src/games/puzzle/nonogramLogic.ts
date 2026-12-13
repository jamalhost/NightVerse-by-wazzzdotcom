import type { Language } from '../../types';

export interface NonogramLevel {
  id: string;
  level: number;
  size: number;
  title: Record<Language, string>;
  solution: number[][]; // 1 = filled, 0 = empty
}

export const NONOGRAM_LEVELS: NonogramLevel[] = [
  {
    id: 'nono-1',
    level: 1,
    size: 5,
    title: { id: 'Lv 1 · Tanda Tambah', en: 'Lv 1 · Astral Cross' },
    solution: [
      [0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0],
      [1, 1, 1, 1, 1],
      [0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0],
    ],
  },
  {
    id: 'nono-2',
    level: 2,
    size: 5,
    title: { id: 'Lv 2 · Berlian Malam', en: 'Lv 2 · Night Gem' },
    solution: [
      [0, 0, 1, 0, 0],
      [0, 1, 1, 1, 0],
      [1, 1, 0, 1, 1],
      [0, 1, 1, 1, 0],
      [0, 0, 1, 0, 0],
    ],
  },
  {
    id: 'nono-3',
    level: 3,
    size: 5,
    title: { id: 'Lv 3 · Hati Kosmos', en: 'Lv 3 · Cosmos Heart' },
    solution: [
      [0, 1, 0, 1, 0],
      [1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0],
      [0, 0, 1, 0, 0],
    ],
  },
  {
    id: 'nono-4',
    level: 4,
    size: 5,
    title: { id: 'Lv 4 · Pondok Bulan', en: 'Lv 4 · Moon Cabin' },
    solution: [
      [0, 0, 1, 0, 0],
      [0, 1, 1, 1, 0],
      [1, 1, 1, 1, 1],
      [1, 0, 1, 0, 1],
      [1, 1, 1, 1, 1],
    ],
  },
  {
    id: 'nono-5',
    level: 5,
    size: 5,
    title: { id: 'Lv 5 · Jam Pasir', en: 'Lv 5 · Hourglass' },
    solution: [
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0],
      [0, 0, 1, 0, 0],
      [0, 1, 1, 1, 0],
      [1, 1, 1, 1, 1],
    ],
  },
  {
    id: 'nono-6',
    level: 6,
    size: 6,
    title: { id: 'Lv 6 · Sabit Bulan', en: 'Lv 6 · Crescent' },
    solution: [
      [0, 0, 1, 1, 1, 0],
      [0, 1, 1, 0, 0, 0],
      [1, 1, 0, 0, 0, 0],
      [1, 1, 0, 0, 0, 0],
      [0, 1, 1, 0, 0, 0],
      [0, 0, 1, 1, 1, 0],
    ],
  },
  {
    id: 'nono-7',
    level: 7,
    size: 6,
    title: { id: 'Lv 7 · Mahkota Bintang', en: 'Lv 7 · Star Crown' },
    solution: [
      [1, 0, 1, 1, 0, 1],
      [1, 1, 1, 1, 1, 1],
      [1, 1, 0, 0, 1, 1],
      [1, 1, 1, 1, 1, 1],
      [0, 1, 1, 1, 1, 0],
      [0, 1, 1, 1, 1, 0],
    ],
  },
  {
    id: 'nono-8',
    level: 8,
    size: 6,
    title: { id: 'Lv 8 · Lentera Malam', en: 'Lv 8 · Night Lantern' },
    solution: [
      [0, 0, 1, 1, 0, 0],
      [0, 1, 1, 1, 1, 0],
      [1, 0, 1, 1, 0, 1],
      [1, 0, 1, 1, 0, 1],
      [0, 1, 1, 1, 1, 0],
      [0, 0, 1, 1, 0, 0],
    ],
  },
];

export function computeLineClues(line: number[]): number[] {
  const clues: number[] = [];
  let run = 0;
  for (const cell of line) {
    if (cell === 1) {
      run++;
    } else if (run > 0) {
      clues.push(run);
      run = 0;
    }
  }
  if (run > 0) clues.push(run);
  return clues.length > 0 ? clues : [0];
}

export function getNonogramClues(solution: number[][]): {
  rows: number[][];
  cols: number[][];
} {
  const size = solution.length;
  const rows = solution.map((r) => computeLineClues(r));
  const cols = Array.from({ length: size }, (_, c) =>
    computeLineClues(solution.map((r) => r[c]))
  );
  return { rows, cols };
}

export function isNonogramSolved(grid: number[][], solution: number[][]): boolean {
  for (let r = 0; r < solution.length; r++) {
    for (let c = 0; c < solution[r].length; c++) {
      const filled = grid[r]?.[c] === 1 ? 1 : 0;
      if (filled !== solution[r][c]) return false;
    }
  }
  return true;
}
