export interface LightsOutLevel {
  level: number;
  size: number;
  parMoves: number;
  seedTaps: Array<[number, number]>;
}

export function toggleLightsOut(grid: boolean[][], r: number, c: number): boolean[][] {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const next = grid.map((row) => [...row]);
  const deltas = [
    [0, 0],
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  for (const [dr, dc] of deltas) {
    const nr = r + dr;
    const nc = c + dc;
    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
      next[nr][nc] = !next[nr][nc];
    }
  }
  return next;
}

export function isLightsOutSolved(grid: boolean[][]): boolean {
  return grid.every((row) => row.every((cell) => !cell));
}

export function buildLightsOutBoard(size: number, seedTaps: Array<[number, number]>): boolean[][] {
  let grid: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false)
  );
  for (const [r, c] of seedTaps) {
    grid = toggleLightsOut(grid, r, c);
  }
  return grid;
}

// Each level is constructed via reverse taps from an all-off board -> 100% solvable
export const LIGHTSOUT_LEVELS: LightsOutLevel[] = [
  {
    level: 1,
    size: 5,
    parMoves: 2,
    seedTaps: [
      [2, 2],
      [1, 2],
    ],
  },
  {
    level: 2,
    size: 5,
    parMoves: 3,
    seedTaps: [
      [1, 1],
      [3, 3],
      [2, 2],
    ],
  },
  {
    level: 3,
    size: 5,
    parMoves: 4,
    seedTaps: [
      [0, 2],
      [2, 0],
      [2, 4],
      [4, 2],
    ],
  },
  {
    level: 4,
    size: 5,
    parMoves: 5,
    seedTaps: [
      [0, 0],
      [0, 4],
      [4, 0],
      [4, 4],
      [2, 2],
    ],
  },
  {
    level: 5,
    size: 5,
    parMoves: 6,
    seedTaps: [
      [1, 0],
      [1, 4],
      [3, 0],
      [3, 4],
      [2, 1],
      [2, 3],
    ],
  },
  {
    level: 6,
    size: 5,
    parMoves: 7,
    seedTaps: [
      [0, 1],
      [1, 3],
      [2, 2],
      [3, 1],
      [4, 3],
      [1, 1],
      [3, 3],
    ],
  },
  {
    level: 7,
    size: 5,
    parMoves: 8,
    seedTaps: [
      [0, 0],
      [0, 2],
      [1, 1],
      [2, 3],
      [3, 0],
      [3, 4],
      [4, 2],
      [4, 4],
    ],
  },
  {
    level: 8,
    size: 5,
    parMoves: 9,
    seedTaps: [
      [0, 1],
      [0, 3],
      [1, 2],
      [2, 0],
      [2, 4],
      [3, 1],
      [3, 3],
      [4, 0],
      [4, 4],
    ],
  },
  {
    level: 9,
    size: 5,
    parMoves: 10,
    seedTaps: [
      [0, 0],
      [0, 4],
      [1, 1],
      [1, 3],
      [2, 2],
      [3, 0],
      [3, 4],
      [4, 1],
      [4, 2],
      [4, 3],
    ],
  },
  {
    level: 10,
    size: 5,
    parMoves: 11,
    seedTaps: [
      [0, 2],
      [1, 0],
      [1, 2],
      [1, 4],
      [2, 1],
      [2, 3],
      [3, 0],
      [3, 2],
      [3, 4],
      [4, 1],
      [4, 3],
    ],
  },
  {
    level: 11,
    size: 5,
    parMoves: 12,
    seedTaps: [
      [0, 0],
      [0, 1],
      [0, 3],
      [0, 4],
      [1, 2],
      [2, 0],
      [2, 4],
      [3, 1],
      [3, 3],
      [4, 0],
      [4, 2],
      [4, 4],
    ],
  },
  {
    level: 12,
    size: 5,
    parMoves: 14,
    seedTaps: [
      [0, 0],
      [0, 2],
      [0, 4],
      [1, 1],
      [1, 3],
      [2, 0],
      [2, 2],
      [2, 4],
      [3, 1],
      [3, 3],
      [4, 0],
      [4, 2],
      [4, 3],
      [4, 4],
    ],
  },
];
