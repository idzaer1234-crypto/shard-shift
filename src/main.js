import { LEVELS, createState, movePlayer, restartLevel, nextLevel } from './engine.js';

const board = document.querySelector('#board');
const levelLabel = document.querySelector('#level-label');
const shardLabel = document.querySelector('#shard-count');
const heartLabel = document.querySelector('#heart-count');
const moveLabel = document.querySelector('#move-count');
const message = document.querySelector('#message');
const overlay = document.querySelector('#result-overlay');
const resultTitle = document.querySelector('#result-title');
const resultText = document.querySelector('#result-text');
const resultAction = document.querySelector('#result-action');
const restartButton = document.querySelector('#restart');
const soundButton = document.querySelector('#sound-toggle');

let state = createState();
let soundOn = false;
let audioContext;
let touchStart = null;

function beep(frequency = 520, duration = 0.07) {
  if (!soundOn) return;
  try {
    audioContext ??= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    gain.gain.setValueAtTime(0.045, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
  } catch { /* Audio is optional; visual feedback remains complete. */ }
}

function render() {
  board.replaceChildren();
  board.style.setProperty('--columns', state.map[0].length);
  state.map.forEach((row, y) => row.forEach((tile, x) => {
    const cell = document.createElement('div');
    cell.className = `cell ${tileClass(tile)}`;
    cell.setAttribute('aria-label', tileLabel(tile, x, y));
    cell.setAttribute('role', 'img');
    if (state.player.x === x && state.player.y === y) {
      const player = document.createElement('span');
      player.className = 'player';
      player.textContent = '◆';
      player.setAttribute('aria-label', 'You');
      cell.append(player);
    } else if (tile === 'S') {
      cell.textContent = '✦';
    } else if (tile === 'X') {
      cell.textContent = '⌁';
    } else if (tile === 'E') {
      cell.textContent = '◎';
    }
    board.append(cell);
  }));

  levelLabel.textContent = `${String(state.levelIndex + 1).padStart(2, '0')} / ${String(LEVELS.length).padStart(2, '0')} · ${state.levelName}`;
  shardLabel.textContent = `${state.shardsTotal - state.shardsLeft} / ${state.shardsTotal}`;
  heartLabel.textContent = '♥'.repeat(state.hearts) + '♡'.repeat(3 - state.hearts);
  moveLabel.textContent = String(state.moves);
  message.textContent = state.message;
  overlay.hidden = !['won', 'lost', 'complete'].includes(state.status);
  if (state.status === 'won') {
    resultTitle.textContent = 'SECTOR CLEARED';
    resultText.textContent = `Beacon reached in ${state.moves} moves. The next sector is waiting.`;
    resultAction.textContent = 'Next sector';
  } else if (state.status === 'lost') {
    resultTitle.textContent = 'SIGNAL LOST';
    resultText.textContent = 'Static drained your last heart. Reset and try a new route.';
    resultAction.textContent = 'Retry sector';
  } else if (state.status === 'complete') {
    resultTitle.textContent = 'RELAY RESTORED';
    resultText.textContent = `All four sectors cleared in ${state.moves} moves. Nice routing.`;
    resultAction.textContent = 'Play again';
  }
}

function tileClass(tile) {
  return ({ '#': 'wall', S: 'shard', X: 'static', E: 'beacon' })[tile] || 'floor';
}
function tileLabel(tile, x, y) {
  const labels = { '#': 'Wall', S: 'Energy shard', X: 'Static hazard', E: 'Exit beacon' };
  return `${labels[tile] || 'Floor'} at row ${y + 1}, column ${x + 1}`;
}
function act(direction) {
  const before = state;
  state = movePlayer(state, direction);
  if (state !== before) {
    if (state.hearts < before.hearts) beep(150, 0.18);
    else if (state.shardsLeft < before.shardsLeft) beep(760, 0.1);
    else if (state.status === 'won' || state.status === 'complete') beep(920, 0.2);
    else beep(360, 0.035);
  }
  render();
}

const keyMap = {
  ArrowUp: 'up', w: 'up', W: 'up',
  ArrowDown: 'down', s: 'down', S: 'down',
  ArrowLeft: 'left', a: 'left', A: 'left',
  ArrowRight: 'right', d: 'right', D: 'right'
};
window.addEventListener('keydown', event => {
  const direction = keyMap[event.key];
  if (direction) {
    event.preventDefault();
    act(direction);
  } else if (event.key.toLowerCase() === 'r') {
    state = restartLevel(state);
    render();
  }
});

document.querySelectorAll('[data-direction]').forEach(button => {
  button.addEventListener('click', () => act(button.dataset.direction));
});
board.addEventListener('touchstart', event => {
  const touch = event.changedTouches[0];
  touchStart = { x: touch.clientX, y: touch.clientY };
}, { passive: true });
board.addEventListener('touchend', event => {
  if (!touchStart) return;
  const touch = event.changedTouches[0];
  const dx = touch.clientX - touchStart.x;
  const dy = touch.clientY - touchStart.y;
  touchStart = null;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return;
  act(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
}, { passive: true });

restartButton.addEventListener('click', () => { state = restartLevel(state); render(); });
resultAction.addEventListener('click', () => {
  if (state.status === 'won') state = nextLevel(state);
  else state = createState(0);
  render();
});
soundButton.addEventListener('click', () => {
  soundOn = !soundOn;
  soundButton.textContent = soundOn ? 'Sound: on' : 'Sound: off';
  soundButton.setAttribute('aria-pressed', String(soundOn));
  if (soundOn) beep(620);
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && audioContext?.state === 'running') audioContext.suspend();
});
render();

[executed on device: localhost (f7b66533-5ca1-446b-85d6-162bf7b58293)]