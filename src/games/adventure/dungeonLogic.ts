export type SentinelKind = 'patrol' | 'hunter';

export interface Sentinel {
  id: string;
  r: number;
  c: number;
  dr: number;
  dc: number;
  kind: SentinelKind;
}

export interface DungeonLevelDef {
  level: number;
  rows: number;
  cols: number;
  title: { id: string; en: string };
  start: { r: number; c: number };
  keyPos: { r: number; c: number };
  exit: { r: number; c: number };
  shards: Array<{ r: number; c: number }>;
  walls: Array<[number, number]>;
  sentinels: Sentinel[];
}

export interface DungeonRuntimeState {
  level: number;
  rows: number;
  cols: number;
  player: { r: number; c: number };
  hasKey: boolean;
  exit: { r: number; c: number };
  keyPos: { r: number; c: number };
  shardsLeft: Array<{ r: number; c: number }>;
  wallSet: Set<string>;
  sentinels: Sentinel[];
  steps: number;
  score: number;
  status: 'playing' | 'won' | 'caught';
}

export const DUNGEON_LEVELS: DungeonLevelDef[] = [
  {
    level: 1,
    rows: 7,
    cols: 7,
    title: { id: 'Lantai 1 · Pelataran Bulan', en: 'Floor 1 · Moon Courtyard' },
    start: { r: 6, c: 0 },
    keyPos: { r: 1, c: 1 },
    exit: { r: 0, c: 6 },
    shards: [
      { r: 5, c: 3 },
      { r: 2, c: 5 },
    ],
    walls: [
      [1, 3],
      [2, 3],
      [3, 1],
      [4, 1],
      [4, 4],
      [4, 5],
    ],
    sentinels: [
      { id: 's1', r: 3, c: 4, dr: 0, dc: 1, kind: 'patrol' },
    ],
  },
  {
    level: 2,
    rows: 8,
    cols: 8,
    title: { id: 'Lantai 2 · Lorong Pilar', en: 'Floor 2 · Pillar Corridor' },
    start: { r: 7, c: 0 },
    keyPos: { r: 0, c: 1 },
    exit: { r: 0, c: 7 },
    shards: [
      { r: 4, c: 3 },
      { r: 6, c: 6 },
    ],
    walls: [
      [1, 2],
      [2, 2],
      [2, 5],
      [3, 5],
      [5, 2],
      [5, 3],
      [5, 5],
      [6, 1],
    ],
    sentinels: [
      { id: 's1', r: 2, c: 4, dr: 0, dc: -1, kind: 'patrol' },
      { id: 's2', r: 4, c: 6, dr: 1, dc: 0, kind: 'patrol' },
    ],
  },
  {
    level: 3,
    rows: 8,
    cols: 8,
    title: { id: 'Lantai 3 · Kubah Bayangan', en: 'Floor 3 · Shadow Vault' },
    start: { r: 7, c: 3 },
    keyPos: { r: 1, c: 6 },
    exit: { r: 0, c: 0 },
    shards: [
      { r: 3, c: 1 },
      { r: 5, c: 6 },
      { r: 2, c: 4 },
    ],
    walls: [
      [1, 2],
      [1, 3],
      [2, 5],
      [3, 3],
      [4, 3],
      [4, 4],
      [5, 1],
      [6, 5],
    ],
    sentinels: [
      { id: 's1', r: 2, c: 1, dr: 1, dc: 0, kind: 'patrol' },
      { id: 's2', r: 4, c: 6, dr: 0, dc: -1, kind: 'hunter' },
    ],
  },
  {
    level: 4,
    rows: 9,
    cols: 9,
    title: { id: 'Lantai 4 · Ruang Penjaga', en: 'Floor 4 · Sentinel Hall' },
    start: { r: 8, c: 0 },
    keyPos: { r: 8, c: 8 },
    exit: { r: 0, c: 4 },
    shards: [
      { r: 4, c: 1 },
      { r: 4, c: 7 },
      { r: 1, c: 4 },
    ],
    walls: [
      [2, 2],
      [2, 3],
      [2, 5],
      [2, 6],
      [5, 2],
      [5, 6],
      [6, 3],
      [6, 4],
      [6, 5],
    ],
    sentinels: [
      { id: 's1', r: 3, c: 4, dr: 0, dc: 1, kind: 'patrol' },
      { id: 's2', r: 6, c: 1, dr: -1, dc: 0, kind: 'patrol' },
      { id: 's3', r: 1, c: 7, dr: 1, dc: 0, kind: 'hunter' },
    ],
  },
  {
    level: 5,
    rows: 9,
    cols: 9,
    title: { id: 'Lantai 5 · Menara Gerhana', en: 'Floor 5 · Eclipse Spire' },
    start: { r: 8, c: 4 },
    keyPos: { r: 0, c: 0 },
    exit: { r: 0, c: 8 },
    shards: [
      { r: 4, c: 4 },
      { r: 7, c: 1 },
      { r: 7, c: 7 },
    ],
    walls: [
      [1, 3],
      [1, 5],
      [3, 1],
      [3, 3],
      [3, 5],
      [3, 7],
      [5, 2],
      [5, 6],
      [7, 3],
      [7, 5],
    ],
    sentinels: [
      { id: 's1', r: 2, c: 2, dr: 0, dc: 1, kind: 'patrol' },
      { id: 's2', r: 6, c: 6, dr: 0, dc: -1, kind: 'patrol' },
      { id: 's3', r: 2, c: 6, dr: 1, dc: 0, kind: 'hunter' },
    ],
  },
  {
    level: 6,
    rows: 9,
    cols: 9,
    title: { id: 'Lantai 6 · Cermin Bintang', en: 'Floor 6 · Star Mirror' },
    start: { r: 8, c: 0 },
    keyPos: { r: 1, c: 7 },
    exit: { r: 8, c: 8 },
    shards: [
      { r: 4, c: 4 },
      { r: 0, c: 4 },
      { r: 6, c: 2 },
    ],
    walls: [
      [1, 2],
      [2, 2],
      [2, 6],
      [4, 2],
      [4, 6],
      [6, 4],
      [7, 4],
      [7, 7],
    ],
    sentinels: [
      { id: 's1', r: 3, c: 4, dr: 0, dc: 1, kind: 'patrol' },
      { id: 's2', r: 5, c: 4, dr: 0, dc: -1, kind: 'patrol' },
      { id: 's3', r: 1, c: 4, dr: 1, dc: 0, kind: 'hunter' },
    ],
  },
  {
    level: 7,
    rows: 10,
    cols: 10,
    title: { id: 'Lantai 7 · Labirin Penjaga', en: 'Floor 7 · Warden Maze' },
    start: { r: 9, c: 0 },
    keyPos: { r: 0, c: 9 },
    exit: { r: 0, c: 0 },
    shards: [
      { r: 4, c: 4 },
      { r: 5, c: 8 },
      { r: 8, c: 5 },
    ],
    walls: [
      [1, 2],
      [2, 2],
      [2, 3],
      [2, 7],
      [3, 7],
      [5, 2],
      [5, 5],
      [6, 5],
      [7, 2],
      [7, 7],
      [8, 7],
    ],
    sentinels: [
      { id: 's1', r: 3, c: 4, dr: 0, dc: 1, kind: 'patrol' },
      { id: 's2', r: 6, c: 2, dr: 1, dc: 0, kind: 'patrol' },
      { id: 's3', r: 4, c: 8, dr: -1, dc: 0, kind: 'hunter' },
      { id: 's4', r: 1, c: 6, dr: 0, dc: -1, kind: 'hunter' },
    ],
  },
  {
    level: 8,
    rows: 10,
    cols: 10,
    title: { id: 'Lantai 8 · Takhta Kosmos', en: 'Floor 8 · Cosmos Sanctum' },
    start: { r: 9, c: 4 },
    keyPos: { r: 0, c: 4 },
    exit: { r: 4, c: 9 },
    shards: [
      { r: 2, c: 2 },
      { r: 2, c: 7 },
      { r: 7, c: 2 },
      { r: 7, c: 7 },
    ],
    walls: [
      [1, 3],
      [1, 6],
      [3, 1],
      [3, 4],
      [3, 5],
      [3, 8],
      [6, 1],
      [6, 4],
      [6, 5],
      [6, 8],
      [8, 3],
      [8, 6],
    ],
    sentinels: [
      { id: 's1', r: 2, c: 4, dr: 0, dc: 1, kind: 'patrol' },
      { id: 's2', r: 7, c: 5, dr: 0, dc: -1, kind: 'patrol' },
      { id: 's3', r: 4, c: 2, dr: 1, dc: 0, kind: 'hunter' },
      { id: 's4', r: 5, c: 7, dr: -1, dc: 0, kind: 'hunter' },
    ],
  },
];

export function initDungeonState(levelIndex: number, carryScore = 0): DungeonRuntimeState {
  const def = DUNGEON_LEVELS[Math.max(0, Math.min(DUNGEON_LEVELS.length - 1, levelIndex))];
  return {
    level: def.level,
    rows: def.rows,
    cols: def.cols,
    player: { ...def.start },
    hasKey: false,
    exit: { ...def.exit },
    keyPos: { ...def.keyPos },
    shardsLeft: def.shards.map((s) => ({ ...s })),
    wallSet: new Set(def.walls.map(([r, c]) => `${r},${c}`)),
    sentinels: def.sentinels.map((s) => ({ ...s })),
    steps: 0,
    score: carryScore,
    status: 'playing',
  };
}

function isFreeCell(r: number, c: number, rows: number, cols: number, wallSet: Set<string>): boolean {
  return r >= 0 && r < rows && c >= 0 && c < cols && !wallSet.has(`${r},${c}`);
}

export function predictSentinelNext(
  sentinel: Sentinel,
  player: { r: number; c: number },
  rows: number,
  cols: number,
  wallSet: Set<string>,
  turnNumber: number
): { r: number; c: number; dr: number; dc: number } {
  if (sentinel.kind === 'hunter' && turnNumber % 2 === 0) {
    // Hunter steps toward player every even turn when path is clear
    const dRow = Math.sign(player.r - sentinel.r);
    const dCol = Math.sign(player.c - sentinel.c);
    const tryDirs: Array<[number, number]> =
      Math.abs(player.r - sentinel.r) >= Math.abs(player.c - sentinel.c)
        ? [
            [dRow, 0],
            [0, dCol],
          ]
        : [
            [0, dCol],
            [dRow, 0],
          ];
    for (const [dr, dc] of tryDirs) {
      if (dr === 0 && dc === 0) continue;
      if (isFreeCell(sentinel.r + dr, sentinel.c + dc, rows, cols, wallSet)) {
        return { r: sentinel.r + dr, c: sentinel.c + dc, dr, dc };
      }
    }
    return { r: sentinel.r, c: sentinel.c, dr: sentinel.dr, dc: sentinel.dc };
  }

  const nr = sentinel.r + sentinel.dr;
  const nc = sentinel.c + sentinel.dc;
  if (isFreeCell(nr, nc, rows, cols, wallSet)) {
    return { r: nr, c: nc, dr: sentinel.dr, dc: sentinel.dc };
  }
  const revDr = -sentinel.dr;
  const revDc = -sentinel.dc;
  const br = sentinel.r + revDr;
  const bc = sentinel.c + revDc;
  if (isFreeCell(br, bc, rows, cols, wallSet)) {
    return { r: br, c: bc, dr: revDr, dc: revDc };
  }
  return { r: sentinel.r, c: sentinel.c, dr: revDr, dc: revDc };
}

export function stepDungeon(
  state: DungeonRuntimeState,
  dr: number,
  dc: number
): { nextState: DungeonRuntimeState; event: 'blocked' | 'move' | 'key' | 'shard' | 'won' | 'caught' } {
  if (state.status !== 'playing') return { nextState: state, event: 'blocked' };

  const nr = state.player.r + dr;
  const nc = state.player.c + dc;
  if (!isFreeCell(nr, nc, state.rows, state.cols, state.wallSet)) {
    return { nextState: state, event: 'blocked' };
  }

  const nextSteps = state.steps + 1;
  let hasKey = state.hasKey;
  let score = state.score;
  let event: 'move' | 'key' | 'shard' | 'won' | 'caught' = 'move';

  if (!hasKey && nr === state.keyPos.r && nc === state.keyPos.c) {
    hasKey = true;
    score += 40;
    event = 'key';
  }

  let shardsLeft = state.shardsLeft;
  const shardIdx = shardsLeft.findIndex((s) => s.r === nr && s.c === nc);
  if (shardIdx !== -1) {
    shardsLeft = shardsLeft.filter((_, idx) => idx !== shardIdx);
    score += 30;
    if (event === 'move') event = 'shard';
  }

  // Exit reached with key -> floor clear immediately
  if (hasKey && nr === state.exit.r && nc === state.exit.c) {
    const clearBonus = 100 + state.level * 25;
    return {
      nextState: {
        ...state,
        player: { r: nr, c: nc },
        hasKey,
        shardsLeft,
        steps: nextSteps,
        score: score + clearBonus,
        status: 'won',
      },
      event: 'won',
    };
  }

  // Check collision if player walked directly onto a sentinel
  if (state.sentinels.some((s) => s.r === nr && s.c === nc)) {
    return {
      nextState: {
        ...state,
        player: { r: nr, c: nc },
        hasKey,
        shardsLeft,
        steps: nextSteps,
        score,
        status: 'caught',
      },
      event: 'caught',
    };
  }

  // Advance sentinels
  const movedSentinels = state.sentinels.map((s) => {
    const pred = predictSentinelNext(s, { r: nr, c: nc }, state.rows, state.cols, state.wallSet, nextSteps);
    return { ...s, r: pred.r, c: pred.c, dr: pred.dr, dc: pred.dc };
  });

  if (movedSentinels.some((s) => s.r === nr && s.c === nc)) {
    return {
      nextState: {
        ...state,
        player: { r: nr, c: nc },
        hasKey,
        shardsLeft,
        sentinels: movedSentinels,
        steps: nextSteps,
        score,
        status: 'caught',
      },
      event: 'caught',
    };
  }

  return {
    nextState: {
      ...state,
      player: { r: nr, c: nc },
      hasKey,
      shardsLeft,
      sentinels: movedSentinels,
      steps: nextSteps,
      score,
      status: 'playing',
    },
    event,
  };
}
