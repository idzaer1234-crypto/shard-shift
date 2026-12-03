export const LEVELS = [
  {
    name: 'First Signal',
    map: [
      '#######',
      '#P..S.#',
      '#.#.#.#',
      '#.....#',
      '#.###.#',
      '#S.S.E#',
      '#######'
    ]
  },
  {
    name: 'Static Garden',
    map: [
      '#######',
      '#P..S.#',
      '#.#X#.#',
      '#.....#',
      '#.###.#',
      '#S.S.E#',
      '#######'
    ]
  },
  {
    name: 'Fault Line',
    map: [
      '#######',
      '#P#..S#',
      '#...X.#',
      '###.#.#',
      '#...X.#',
      '#S.S.E#',
      '#######'
    ]
  },
  {
    name: 'Last Beacon',
    map: [
      '#######',
      '#P..S.#',
      '#X#.#.#',
      '#.....#',
      '#.#X#.#',
      '#S.S.E#',
      '#######'
    ]
  }
];

const DELTAS = {
  up: [0, -1],
  down: [0, 1],
  left: [-1, 0],
  right: [1, 0]
};

function copyMap(map) {
  return map.map(row => row.split(''));
}

export function createState(levelIndex = 0) {
  const safeIndex = Math.max(0, Math.min(levelIndex, LEVELS.length - 1));
  const source = LEVELS[safeIndex];
  const map = copyMap(source.map);
  let start = { x: 1, y: 1 };
  let shardCount = 0;
  for (let y = 0; y < map.length; y += 1) {
    for (let x = 0; x < map[y].length; x += 1) {
      if (map[y][x] === 'P') {
        start = { x, y };
        map[y][x] = '.';
      }
      if (map[y][x] === 'S') shardCount += 1;
    }
  }
  return {
    levelIndex: safeIndex,
    levelName: source.name,
    map,
    start,
    player: { ...start },
    shardsLeft: shardCount,
    shardsTotal: shardCount,
    hearts: 3,
    moves: 0,
    status: 'playing',
    message: 'Collect every shard. Then reach the beacon.'
  };
}

export function movePlayer(state, direction) {
  if (state.status !== 'playing' || !DELTAS[direction]) return state;
  const [dx, dy] = DELTAS[direction];
  const x = state.player.x + dx;
  const y = state.player.y + dy;
  if (y < 0 || y >= state.map.length || x < 0 || x >= state.map[y].length) return state;
  const tile = state.map[y][x];
  if (tile === '#') return state;
  if (tile === 'E' && state.shardsLeft > 0) {
    return { ...state, message: `The beacon needs ${state.shardsLeft} more shard${state.shardsLeft === 1 ? '' : 's'}.` };
  }

  const next = {
    ...state,
    map: state.map.map(row => [...row]),
    player: { x, y },
    moves: state.moves + 1,
    message: ''
  };

  if (tile === 'S') {
    next.map[y][x] = '.';
    next.shardsLeft -= 1;
    next.message = next.shardsLeft === 0 ? 'All shards secured. Find the beacon!' : 'Shard secured!';
  } else if (tile === 'X') {
    next.hearts -= 1;
    next.player = { ...state.start };
    next.message = next.hearts === 0 ? 'Signal lost. Retry the level.' : 'Static hit! Back to the start.';
    if (next.hearts === 0) next.status = 'lost';
  } else if (tile === 'E' && next.shardsLeft === 0) {
    next.status = next.levelIndex === LEVELS.length - 1 ? 'complete' : 'won';
    next.message = next.status === 'complete' ? 'Relay restored. You cleared every sector!' : 'Sector cleared. Ready for the next one?';
  }
  return next;
}

export function restartLevel(state) {
  return createState(state.levelIndex);
}

export function nextLevel(state) {
  if (state.status !== 'won') return state;
  return createState(Math.min(state.levelIndex + 1, LEVELS.length - 1));
}

[executed on device: localhost (f7b66533-5ca1-446b-85d6-162bf7b58293)]