export interface MinesweeperCell {
  r: number;
  c: number;
  isMine: boolean;
  adjacent: number;
  revealed: boolean;
  flagged: boolean;
}

export interface MinesweeperLevel {
  level: number;
  rows: number;
  cols: number;
  mines: number;
  label: { id: string; en: string };
}

export const MINESWEEPER_LEVELS: MinesweeperLevel[] = [
  { level: 1, rows: 7, cols: 7, mines: 7, label: { id: 'Lv 1 · 7×7', en: 'Lv 1 · 7×7' } },
  { level: 2, rows: 8, cols: 8, mines: 10, label: { id: 'Lv 2 · 8×8', en: 'Lv 2 · 8×8' } },
  { level: 3, rows: 9, cols: 9, mines: 13, label: { id: 'Lv 3 · 9×9', en: 'Lv 3 · 9×9' } },
  { level: 4, rows: 10, cols: 10, mines: 18, label: { id: 'Lv 4 · 10×10', en: 'Lv 4 · 10×10' } },
  { level: 5, rows: 12, cols: 12, mines: 26, label: { id: 'Lv 5 · 12×12', en: 'Lv 5 · 12×12' } },
];

export function createEmptyMinesweeperBoard(rows: number, cols: number): MinesweeperCell[][] {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => ({
      r,
      c,
      isMine: false,
      adjacent: 0,
      revealed: false,
      flagged: false,
    }))
  );
}

export function populateMinesweeperBoard(
  rows: number,
  cols: number,
  mineCount: number,
  safeR: number,
  safeC: number,
  rng = Math.random
): MinesweeperCell[][] {
  const board = createEmptyMinesweeperBoard(rows, cols);
  const candidates: Array<[number, number]> = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (Math.abs(r - safeR) <= 1 && Math.abs(c - safeC) <= 1) continue;
      candidates.push([r, c]);
    }
  }

  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }

  const count = Math.min(mineCount, candidates.length);
  for (let i = 0; i < count; i++) {
    const [mr, mc] = candidates[i];
    board[mr][mc].isMine = true;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c].isMine) continue;
      let adj = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc].isMine) {
            adj++;
          }
        }
      }
      board[r][c].adjacent = adj;
    }
  }

  return board;
}

export function revealMinesweeperCell(
  board: MinesweeperCell[][],
  startR: number,
  startC: number
): { nextBoard: MinesweeperCell[][]; hitMine: boolean; revealedCount: number } {
  const rows = board.length;
  const cols = board[0]?.length ?? 0;
  const target = board[startR]?.[startC];
  if (!target || target.revealed || target.flagged) {
    return { nextBoard: board, hitMine: false, revealedCount: 0 };
  }

  const next = board.map((row) => row.map((cell) => ({ ...cell })));
  if (next[startR][startC].isMine) {
    next[startR][startC].revealed = true;
    return { nextBoard: next, hitMine: true, revealedCount: 1 };
  }

  const queue: Array<[number, number]> = [[startR, startC]];
  let revealedCount = 0;

  while (queue.length > 0) {
    const [r, c] = queue.shift()!;
    const cell = next[r][c];
    if (cell.revealed || cell.flagged || cell.isMine) continue;
    cell.revealed = true;
    revealedCount++;

    if (cell.adjacent === 0) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
            const neighbor = next[nr][nc];
            if (!neighbor.revealed && !neighbor.flagged && !neighbor.isMine) {
              queue.push([nr, nc]);
            }
          }
        }
      }
    }
  }

  return { nextBoard: next, hitMine: false, revealedCount };
}

export function toggleMinesweeperFlag(
  board: MinesweeperCell[][],
  r: number,
  c: number
): MinesweeperCell[][] {
  const target = board[r]?.[c];
  if (!target || target.revealed) return board;
  return board.map((row, ri) =>
    row.map((cell, ci) => (ri === r && ci === c ? { ...cell, flagged: !cell.flagged } : cell))
  );
}

export function isMinesweeperWon(board: MinesweeperCell[][]): boolean {
  for (const row of board) {
    for (const cell of row) {
      if (!cell.isMine && !cell.revealed) return false;
    }
  }
  return true;
}
