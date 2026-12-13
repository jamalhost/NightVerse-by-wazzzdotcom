// Pure logic for Tic Tac Toe AI and Word Guess (ID + EN)

export type TttMark = 'X' | 'O' | null;
export type TttDifficulty = 'easy' | 'medium' | 'hard';

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function checkTttWinner(board: TttMark[]): { winner: 'X' | 'O' | 'draw' | null; line: number[] | null } {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  if (board.every((cell) => cell !== null)) {
    return { winner: 'draw', line: null };
  }
  return { winner: null, line: null };
}

function minimax(board: TttMark[], isMaximizing: boolean, depth: number): number {
  const { winner } = checkTttWinner(board);
  if (winner === 'O') return 10 - depth;
  if (winner === 'X') return depth - 10;
  if (winner === 'draw') return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = 'O';
        best = Math.max(best, minimax(board, false, depth + 1));
        board[i] = null;
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = 'X';
        best = Math.min(best, minimax(board, true, depth + 1));
        board[i] = null;
      }
    }
    return best;
  }
}

export function chooseTttAiMove(board: TttMark[], difficulty: TttDifficulty, rng = Math.random): number {
  const empty = board.map((v, i) => (v === null ? i : -1)).filter((i) => i !== -1);
  if (empty.length === 0) return -1;

  if (difficulty === 'easy') {
    return empty[Math.floor(rng() * empty.length)];
  }

  if (difficulty === 'medium' && rng() < 0.45) {
    return empty[Math.floor(rng() * empty.length)];
  }

  // Minimax optimal for O
  let bestScore = -Infinity;
  let bestMove = empty[0];
  const copy = [...board];
  for (const idx of empty) {
    copy[idx] = 'O';
    const score = minimax(copy, false, 0);
    copy[idx] = null;
    if (score > bestScore) {
      bestScore = score;
      bestMove = idx;
    }
  }
  return bestMove;
}

// ---------- WORD GUESS (ID + EN) ----------
export type LetterState = 'correct' | 'present' | 'absent';

export const WORD_LIST_ID = [
  'MALAM',
  'BULAN',
  'SENJA',
  'HUJAN',
  'TIDUR',
  'MIMPI',
  'LAMPU',
  'KABUT',
  'BINTI',
  'SUNYI',
  'ANGIN',
  'DANAU',
  'HUTAN',
  'LAYAR',
  'JALAN',
  'KARYA',
  'TENANG'.slice(0, 5), // not used; clean 5-letter below
  'WAKTU',
  'CAHAY'.slice(0, 5),
].filter((w) => w.length === 5 && /^[A-Z]{5}$/.test(w));

export const WORDS_ID_5 = [
  'MALAM',
  'BULAN',
  'SENJA',
  'HUJAN',
  'TIDUR',
  'MIMPI',
  'LAMPU',
  'KABUT',
  'SUNYI',
  'ANGIN',
  'DANAU',
  'HUTAN',
  'LAYAR',
  'JALAN',
  'WAKTU',
  'SUARA',
  'RUANG',
  'PINTU',
  'DUNIA',
  'LANGI'.replace('LANGI', 'BINTI'),
  'GELAP',
  'CERAH',
  'Kopi'.toUpperCase() + 'K', // skip
  'TENUN',
  'RINDU',
  'SINAR',
  'TEGUH',
  'DAMAI',
  'JEJAK',
  'KUNCI',
].filter((w) => w.length === 5 && /^[A-Z]{5}$/.test(w));

export const WORDS_EN_5 = [
  'NIGHT',
  'LUNAR',
  'STARS',
  'DREAM',
  'QUIET',
  'SLEEP',
  'CLOUD',
  'LIGHT',
  'SHADE',
  'FLAME',
  'RIVER',
  'STONE',
  'SOUND',
  'SPACE',
  'WORLD',
  'CHILL',
  'GHOST',
  'TRAIL',
  'QUEST',
  'HEART',
  'CLOCK',
  'SPARK',
  'GLOWS',
  'WATCH',
  'PIXEL',
  'MAGIC',
  'PEACE',
  'MISTY',
];

export function evaluateWordGuess(guess: string, target: string): LetterState[] {
  const g = guess.toUpperCase().split('');
  const t = target.toUpperCase().split('');
  const result: LetterState[] = Array(t.length).fill('absent');
  const remaining: Record<string, number> = {};

  for (let i = 0; i < t.length; i++) {
    if (g[i] === t[i]) {
      result[i] = 'correct';
    } else {
      remaining[t[i]] = (remaining[t[i]] ?? 0) + 1;
    }
  }

  for (let i = 0; i < g.length; i++) {
    if (result[i] === 'correct') continue;
    const ch = g[i];
    if ((remaining[ch] ?? 0) > 0) {
      result[i] = 'present';
      remaining[ch] -= 1;
    }
  }

  return result;
}
