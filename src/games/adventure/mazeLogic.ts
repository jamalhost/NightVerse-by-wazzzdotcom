export interface MazeCell {
  top: boolean;
  right: boolean;
  bottom: boolean;
  left: boolean;
}

export interface MazeData {
  cols: number;
  rows: number;
  grid: MazeCell[][];
  start: { r: number; c: number };
  exit: { r: number; c: number };
  lanterns: Array<{ r: number; c: number }>;
}

export function generateMaze(cols: number, rows: number, rng = Math.random): MazeData {
  const grid: MazeCell[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({
      top: true,
      right: true,
      bottom: true,
      left: true,
    }))
  );

  const visited: boolean[][] = Array.from({ length: rows }, () => Array(cols).fill(false));
  const stack: Array<{ r: number; c: number }> = [{ r: 0, c: 0 }];
  visited[0][0] = true;

  while (stack.length > 0) {
    const cur = stack[stack.length - 1];
    const neighbors: Array<{ r: number; c: number; dir: 'top' | 'right' | 'bottom' | 'left' }> = [];

    if (cur.r > 0 && !visited[cur.r - 1][cur.c]) neighbors.push({ r: cur.r - 1, c: cur.c, dir: 'top' });
    if (cur.c < cols - 1 && !visited[cur.r][cur.c + 1]) neighbors.push({ r: cur.r, c: cur.c + 1, dir: 'right' });
    if (cur.r < rows - 1 && !visited[cur.r + 1][cur.c]) neighbors.push({ r: cur.r + 1, c: cur.c, dir: 'bottom' });
    if (cur.c > 0 && !visited[cur.r][cur.c - 1]) neighbors.push({ r: cur.r, c: cur.c - 1, dir: 'left' });

    if (neighbors.length === 0) {
      stack.pop();
      continue;
    }

    const pick = neighbors[Math.floor(rng() * neighbors.length)];
    if (pick.dir === 'top') {
      grid[cur.r][cur.c].top = false;
      grid[pick.r][pick.c].bottom = false;
    } else if (pick.dir === 'right') {
      grid[cur.r][cur.c].right = false;
      grid[pick.r][pick.c].left = false;
    } else if (pick.dir === 'bottom') {
      grid[cur.r][cur.c].bottom = false;
      grid[pick.r][pick.c].top = false;
    } else {
      grid[cur.r][cur.c].left = false;
      grid[pick.r][pick.c].right = false;
    }

    visited[pick.r][pick.c] = true;
    stack.push({ r: pick.r, c: pick.c });
  }

  const start = { r: 0, c: 0 };
  const exit = { r: rows - 1, c: cols - 1 };

  const lanterns: Array<{ r: number; c: number }> = [];
  const targetLanterns = Math.min(5, Math.max(3, Math.floor((cols * rows) / 28)));
  let guard = 0;
  while (lanterns.length < targetLanterns && guard < 100) {
    guard++;
    const r = Math.floor(rng() * rows);
    const c = Math.floor(rng() * cols);
    if ((r === start.r && c === start.c) || (r === exit.r && c === exit.c)) continue;
    if (!lanterns.some((l) => l.r === r && l.c === c)) {
      lanterns.push({ r, c });
    }
  }

  return { cols, rows, grid, start, exit, lanterns };
}

export function isMazeSolvable(maze: MazeData): boolean {
  const { cols, rows, grid, start, exit } = maze;
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const queue: Array<{ r: number; c: number }> = [start];
  visited[start.r][start.c] = true;

  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (cur.r === exit.r && cur.c === exit.c) return true;
    const cell = grid[cur.r][cur.c];
    const moves: Array<{ r: number; c: number; open: boolean }> = [
      { r: cur.r - 1, c: cur.c, open: !cell.top },
      { r: cur.r, c: cur.c + 1, open: !cell.right },
      { r: cur.r + 1, c: cur.c, open: !cell.bottom },
      { r: cur.r, c: cur.c - 1, open: !cell.left },
    ];
    for (const m of moves) {
      if (m.open && m.r >= 0 && m.r < rows && m.c >= 0 && m.c < cols && !visited[m.r][m.c]) {
        visited[m.r][m.c] = true;
        queue.push({ r: m.r, c: m.c });
      }
    }
  }
  return false;
}
