import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, createState, movePlayer, restartLevel, nextLevel } from '../src/engine.js';

test('all levels are rectangular and contain one start, three shards and one exit', () => {
  for (const level of LEVELS) {
    const width = level.map[0].length;
    assert.ok(level.map.every(row => row.length === width));
    assert.equal(level.map.join('').split('P').length - 1, 1);
    assert.equal(level.map.join('').split('S').length - 1, 3);
    assert.equal(level.map.join('').split('E').length - 1, 1);
  }
});

test('player starts at the start marker with three hearts', () => {
  const state = createState();
  assert.deepEqual(state.player, { x: 1, y: 1 });
  assert.equal(state.hearts, 3);
  assert.equal(state.shardsLeft, 3);
});

test('wall collision does not move or spend a move', () => {
  const state = createState();
  const next = movePlayer(state, 'up');
  assert.equal(next, state);
  assert.equal(next.moves, 0);
});

test('collecting a shard removes it from the map and updates the counter', () => {
  const state = createState();
  const next = movePlayer(state, 'right');
  const collected = movePlayer(next, 'right');
  const shard = movePlayer(collected, 'right');
  const final = movePlayer(shard, 'right');
  assert.equal(final.shardsLeft, 2);
  assert.equal(final.map[1][4], '.');
});

test('exit stays locked while shards remain', () => {
  const state = createState();
  let route = state;
  for (const direction of ['down', 'down', 'right', 'right', 'right', 'right', 'down']) route = movePlayer(route, direction);
  const blocked = movePlayer(route, 'down');
  assert.deepEqual(blocked.player, route.player);
  assert.match(blocked.message, /needs 3 more shards/);
});

test('static collision costs one heart and respawns at start', () => {
  const state = createState(1);
  const hit = movePlayer(movePlayer(state, 'right'), 'right');
  const hazard = movePlayer(hit, 'down');
  assert.equal(hazard.hearts, 2);
  assert.deepEqual(hazard.player, hazard.start);
});

test('third static collision ends the run', () => {
  let state = createState(1);
  for (let i = 0; i < 3; i += 1) {
    state = movePlayer(state, 'right');
    state = movePlayer(state, 'right');
    state = movePlayer(state, 'down');
  }
  assert.equal(state.hearts, 0);
  assert.equal(state.status, 'lost');
});

test('restart restores the current sector', () => {
  const state = movePlayer(createState(), 'right');
  const restarted = restartLevel(state);
  assert.deepEqual(restarted.player, restarted.start);
  assert.equal(restarted.shardsLeft, 3);
  assert.equal(restarted.moves, 0);
});

test('next level advances only after a win', () => {
  const state = createState();
  assert.equal(nextLevel(state), state);
  const won = { ...state, status: 'won' };
  assert.equal(nextLevel(won).levelIndex, 1);
});

test('every sector has a safe route to its beacon', () => {
  const directions = ['up', 'down', 'left', 'right'];
  for (let level = 0; level < LEVELS.length; level += 1) {
    const queue = [createState(level)];
    const seen = new Set();
    let solved = false;
    while (queue.length && !solved) {
      const current = queue.shift();
      const key = JSON.stringify([current.player, current.map, current.hearts, current.shardsLeft]);
      if (seen.has(key)) continue;
      seen.add(key);
      if (current.status === 'won' || current.status === 'complete') {
        solved = true;
        break;
      }
      for (const direction of directions) {
        const next = movePlayer(current, direction);
        if (next.moves !== current.moves && next.hearts > 0) queue.push(next);
      }
    }
    assert.equal(solved, true, `sector ${level + 1} must be solvable without losing all hearts`);
  }
});

[executed on device: localhost (f7b66533-5ca1-446b-85d6-162bf7b58293)]