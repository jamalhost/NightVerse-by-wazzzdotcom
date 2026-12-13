// Pure game logic for 2048, Sudoku, and Sliding Puzzle

export type Direction = 'up' | 'down' | 'left' | 'right';
export type Grid2048 = number[][];

export function createEmpty2048(): Grid2048 {
  return Array.from({ length: 4 }, () => [0, 0, 0, 0]);
}

export function spawnTile2048(grid: Grid2048, rng = Math.random): Grid2048 {
  const empty: Array<[number, number]> = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (grid[r][c] === 0) empty.push([r, c]);
    }
  }
  if (empty.length === 0) return grid;
  const [r, c] = empty[Math.floor(rng() * empty.length)];
  const next = grid.map((row) => [...row]);
  next[r][c] = rng() < 0.9 ? 2 : 4;
  return next;
}

export function init2048(rng = Math.random): Grid2048 {
  let g = createEmpty2048();
  g = spawnTile2048(g, rng);
  g = spawnTile2048(g, rng);
  return g;
}

function slideRowLeft(row: number[]): { nextRow: number[]; gained: number; moved: boolean } {
  const nonZero = row.filter((v) => v !== 0);
  const merged: number[] = [];
  let gained = 0;
  let i = 0;
  while (i < nonZero.length) {
    if (i + 1 < nonZero.length && nonZero[i] === nonZero[i + 1]) {
      const val = nonZero[i] * 2;
      merged.push(val);
      gained += val;
      i += 2;
    } else {
      merged.push(nonZero[i]);
      i += 1;
    }
  }
  while (merged.length < 4) merged.push(0);
  const moved = merged.some((v, idx) => v !== row[idx]);
  return { nextRow: merged, gained, moved };
}

function rotateGridCW(grid: Grid2048): Grid2048 {
  const out = createEmpty2048();
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      out[c][3 - r] = grid[r][c];
    }
  }
  return out;
}

export function move2048(
  grid: Grid2048,
  dir: Direction
): { grid: Grid2048; gained: number; moved: boolean; reached2048: boolean } {
  const rotationsNeeded = dir === 'left' ? 0 : dir === 'down' ? 1 : dir === 'right' ? 2 : 3;
  let working = grid.map((r) => [...r]);
  for (let i = 0; i < rotationsNeeded; i++) working = rotateGridCW(working);

  let totalGained = 0;
  let anyMoved = false;
  const slid = working.map((row) => {
    const res = slideRowLeft(row);
    totalGained += res.gained;
    if (res.moved) anyMoved = true;
    return res.nextRow;
  });

  working = slid;
  for (let i = 0; i < (4 - rotationsNeeded) % 4; i++) working = rotateGridCW(working);

  const reached2048 = working.some((r) => r.some((v) => v >= 2048));
  return { grid: working, gained: totalGained, moved: anyMoved, reached2048 };
}

export function canMove2048(grid: Grid2048): boolean {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (grid[r][c] === 0) return true;
      if (r < 3 && grid[r][c] === grid[r + 1][c]) return true;
      if (c < 3 && grid[r][c] === grid[r][c + 1]) return true;
    }
  }
  return false;
}

// ---------- SUDOKU ----------
export interface SudokuPuzzle {
  id: string;
  difficulty: 'easy' | 'medium' | 'hard';
  puzzle: string; // 81 chars '0'..'9'
  solution: string; // 81 chars '1'..'9'
}

export const SUDOKU_BANK: SudokuPuzzle[] = [
  {
    id: 'sdk-easy-1',
    difficulty: 'easy',
    puzzle: '530070000600195000098000060800060003400803001700020006060000280000419005000080079',
    solution: '534678912672195348198342567859761423426853791713924856961537284287419635345286179',
  },
  {
    id: 'sdk-easy-2',
    difficulty: 'easy',
    puzzle: '009748000700602000020109000007986241264317598198524367900863020002491006000275900',
    solution: '519748632783652419426139875357986241264317598198524367975863124832491756641275983',
  },
  {
    id: 'sdk-easy-3',
    difficulty: 'easy',
    puzzle: '060104050008305600200000001800407006006000300700901004500000002007206900040508070',
    solution: '963174258178325649254689731821437596496852317735961824589713462317246985642598173',
  },
  {
    id: 'sdk-med-1',
    difficulty: 'medium',
    puzzle: '020608000580009700000040000370000500600000004008000013000020000009800036000306090',
    solution: '123678945584239761967145328372461589691583274458792613836924157219857436745316892',
  },
  {
    id: 'sdk-med-2',
    difficulty: 'medium',
    puzzle: '000260701680070090190004500820100040004602900050003028009300074040050036703018000',
    solution: '435269781682571493197834562826195347374682915951743628519326874248957136763418259',
  },
  {
    id: 'sdk-med-3',
    difficulty: 'medium',
    puzzle: '100489006730000040000001295007120600500703008006095700914600000020000037800512004',
    solution: '152489376739256841468371295387124659591763428246895713914637582625948137873512964',
  },
  {
    id: 'sdk-hard-1',
    difficulty: 'hard',
    puzzle: '800000000003600000070090200050007000000045700000100030001000068008500010090000400',
    solution: '812753649943682175675491283154237896369845721287169534521974368438526917796318452',
  },
  {
    id: 'sdk-hard-2',
    difficulty: 'hard',
    puzzle: '000000907000420180000705026100904000050000040000507009920108000034059000507000000',
    solution: '462831957795426183381795426173984265659312748248567319926178534834259671517643892',
  },
  {
    id: 'sdk-easy-4',
    difficulty: 'easy',
    puzzle: '640080000700216000019000070900070004500904002800030007070000390000521006000090081',
    solution: '645789123783216459219453678961872534537964812824135967172648395398521746456397281',
  },
  {
    id: 'sdk-med-4',
    difficulty: 'medium',
    puzzle: '030709000690001800000050000480000600700000005009000024000030000001900047000407010',
    solution: '234789156695341872178256439483572691712694385569813724947135268321968547856427913',
  },
  {
    id: 'sdk-hard-3',
    difficulty: 'hard',
    puzzle: '900000000004700000080010300060008000000056800000200040002000079009600020010000500',
    solution: '923864751154793286786512394265348917471956832398271645632185479549637128817429563',
  },
  {
    id: 'sdk-hard-4',
    difficulty: 'hard',
    puzzle: '000000108000530290000806037200105000060000050000608001130209000045061000608000000',
    solution: '573942168816537294492816537284195376761423859359678421137289645945361782628754913',
  },
];

export function parseSudokuString(str: string): number[] {
  return str.split('').map((ch) => Number(ch) || 0);
}

export function getSudokuConflicts(board: number[]): Set<number> {
  const conflicts = new Set<number>();
  for (let i = 0; i < 81; i++) {
    const val = board[i];
    if (val === 0) continue;
    const row = Math.floor(i / 9);
    const col = i % 9;
    const boxR = Math.floor(row / 3) * 3;
    const boxC = Math.floor(col / 3) * 3;

    for (let k = 0; k < 9; k++) {
      const rIdx = row * 9 + k;
      if (rIdx !== i && board[rIdx] === val) conflicts.add(i);
      const cIdx = k * 9 + col;
      if (cIdx !== i && board[cIdx] === val) conflicts.add(i);
      const bIdx = (boxR + Math.floor(k / 3)) * 9 + (boxC + (k % 3));
      if (bIdx !== i && board[bIdx] === val) conflicts.add(i);
    }
  }
  return conflicts;
}

export function isSudokuSolved(board: number[], solution: number[]): boolean {
  if (board.length !== 81 || solution.length !== 81) return false;
  return board.every((v, i) => v === solution[i]);
}

// ---------- SLIDING PUZZLE ----------
export function countSlidingInversions(tiles: number[]): number {
  let inv = 0;
  for (let i = 0; i < tiles.length; i++) {
    if (tiles[i] === 0) continue;
    for (let j = i + 1; j < tiles.length; j++) {
      if (tiles[j] !== 0 && tiles[i] > tiles[j]) inv++;
    }
  }
  return inv;
}

export function isSlidingSolvable(tiles: number[], size: number): boolean {
  const inv = countSlidingInversions(tiles);
  if (size % 2 === 1) {
    return inv % 2 === 0;
  }
  const blankIdx = tiles.indexOf(0);
  const blankRowFromBottom = size - Math.floor(blankIdx / size);
  if (blankRowFromBottom % 2 === 0) {
    return inv % 2 === 1;
  }
  return inv % 2 === 0;
}

export function isSlidingSolved(tiles: number[]): boolean {
  for (let i = 0; i < tiles.length - 1; i++) {
    if (tiles[i] !== i + 1) return false;
  }
  return tiles[tiles.length - 1] === 0;
}

export function generateSolvableSlidingBoard(size = 4, rng = Math.random): number[] {
  const total = size * size;
  const arr = Array.from({ length: total }, (_, i) => (i + 1) % total);

  // Fisher-Yates shuffle until solvable and not already solved
  do {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  } while (!isSlidingSolvable(arr, size) || isSlidingSolved(arr));

  return arr;
}

export function canSlideTile(tiles: number[], index: number, size: number): boolean {
  const blank = tiles.indexOf(0);
  const r1 = Math.floor(index / size);
  const c1 = index % size;
  const r2 = Math.floor(blank / size);
  const c2 = blank % size;
  return Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;
}

export function slideTile(tiles: number[], index: number, size: number): number[] {
  if (!canSlideTile(tiles, index, size)) return tiles;
  const blank = tiles.indexOf(0);
  const next = [...tiles];
  [next[blank], next[index]] = [next[index], next[blank]];
  return next;
}
