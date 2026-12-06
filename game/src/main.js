
const canvas = document.querySelector('#scene');
const ctx = canvas.getContext('2d');
const frame = document.querySelector('#frame');

const elements = {
  hud: document.querySelector('#hud'),
  inventory: document.querySelector('#inventory'),
  dialogue: document.querySelector('#dialogue'),
  journal: document.querySelector('#journal'),
  toast: document.querySelector('#toast'),
  ending: document.querySelector('#ending'),
  start: document.querySelector('#start-screen'),
  cursor: document.querySelector('#cursor-label'),
};

let state = freshState();
const audio = new KostAudio();
let lastFrame = performance.now();
let sceneFade = 0;
let mouse = { x: 0, y: 0, cssX: 0, cssY: 0, inside: false };

const entryPositions = {
  porch: { default: 230, frontDoor: 610 },
  corridor: { default: 180, frontDoor: 620, door13: 650, roomDoor: 650, roofDoor: 1115, stairwell: 1115 },
  kitchen: { default: 180, kitchenStairs: 130, rearDoor: 1145, backDoor: 1145 },
  room13: { default: 180, door13: 180 },
  alley: { default: 170, rearDoor: 445, backDoor: 445 },
  rooftop: { default: 190, roofDoor: 430, stairwell: 430 },
};

function logicalPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (1280 / rect.width),
    y: (event.clientY - rect.top) * (720 / rect.height),
    cssX: event.clientX - rect.left,
    cssY: event.clientY - rect.top,
  };
}

function hotspotList() {
  return hotspotsFor(state.scene, state.flags);
}

function hitTest(x, y) {
  const hotspots = hotspotList();
  for (let i = hotspots.length - 1; i >= 0; i--) {
    const hotspot = hotspots[i];
    if (x >= hotspot.x && x <= hotspot.x + hotspot.w && y >= hotspot.y && y <= hotspot.y + hotspot.h) return hotspot;
  }
  return null;
}

function hotspotById(id) {
  return hotspotList().find((hotspot) => hotspot.id === id) || null;
}

function queueHotspotAction(hotspot, itemId = state.selectedItem) {
  state.player.pendingAction = { hotspotId: hotspot.id, itemId };
  state.player.targetX = Math.max(45, Math.min(1235, hotspot.walkX ?? hotspot.x + hotspot.w / 2));
  state.player.facing = state.player.targetX >= state.player.x ? 1 : -1;
  state.player.walking = true;
  const itemText = itemId ? `Use ${itemId} on ${hotspot.label}` : hotspot.kind === 'exit' ? `Go to ${hotspot.label}` : hotspot.kind === 'character' ? `Talk to ${hotspot.label}` : `Look at ${hotspot.label}`;
  say(state, itemText + '…');
}

function changeScene(target, via = 'default') {
  if (!SCENES[target]) return;
  state.previousScene = state.scene;
  state.scene = target;
  const positions = entryPositions[target] || {};
  const x = positions[via] ?? positions.default ?? SCENES[target].entryX;
  state.player.x = x;
  state.player.targetX = x;
  state.player.pendingAction = null;
  state.player.walking = false;
  state.player.facing = x < 640 ? 1 : -1;
  state.hoverHotspot = null;
  state.focusedHotspot = null;
  sceneFade = 1;
  audio.play('click');
  say(state, `${SCENES[target].title}. ${SCENES[target].subtitle}.`);
  saveGame(state);
}

const actionHooks = {
  changeScene,
  sound: (name) => audio.play(name),
  consumeItem: (itemId) => removeItem(state, itemId),
};

function performPendingAction() {
  const pending = state.player.pendingAction;
  if (!pending) return;
  state.player.pendingAction = null;
  const hotspot = hotspotById(pending.hotspotId);
  if (!hotspot) {
    say(state, 'The house shifted; that spot is no longer reachable.');
    return;
  }
  if (pending.itemId) useItemOnHotspot(state, pending.itemId, hotspot, actionHooks);
  else interactHotspot(state, hotspot, actionHooks);
  saveGame(state);
}

function activateHotspot(hotspot) {
  if (!hotspot) return;
  state.stats.clicks += 1;
  audio.ensure();
  queueHotspotAction(hotspot);
  const closeEnough = Math.abs(state.player.x - state.player.targetX) < 18;
  if (closeEnough) performPendingAction();
}

function beginNewGame() {
  clearSave();
  state = freshState();
  state.started = true;
  state.stats.startedAt = performance.now();
  audio.ensure();
  say(state, 'Rain on the tiles. Bu Wiryo is waiting, and Room 13 is quiet in the wrong way.');
  showToast(state, 'The night begins', 'chain');
  saveGame(state);
}

function continueGame() {
  const loaded = loadGame();
  state = loaded || freshState();
  state.started = true;
  state.stats.startedAt = state.stats.startedAt || performance.now();
  state.player.y = SCENES[state.scene].floorY;
  state.player.targetX = state.player.x;
  audio.ensure();
  showToast(state, 'Save continued', 'clue');
}

function restartGame() {
  clearSave();
  state = freshState();
  state.started = true;
  state.stats.startedAt = performance.now();
  say(state, 'The night restarts. Rain returns to the first drop.');
  showToast(state, 'Restarted', 'chain');
  saveGame(state);
}

const ui = new GameUi(elements, {
  newGame: beginNewGame,
  continueGame,
  restart: restartGame,
  selectItem: (itemId) => {
    audio.ensure();
    audio.play('click');
    selectInventoryItem(state, itemId);
    saveGame(state);
  },
  chooseDialogue: (index) => {
    audio.play('talk');
    chooseDialogue(state, index, actionHooks);
    saveGame(state);
  },
  toggleJournal: () => {
    state.journalOpen = !state.journalOpen;
    audio.play('click');
  },
  toggleSound: () => {
    state.soundOn = !state.soundOn;
    audio.setEnabled(state.soundOn);
    saveGame(state);
  },
  closeEnding: () => {
    state.endingOpen = false;
    say(state, 'You remain on the roof as the rain softens. The ending is written.');
  },
});

function updateHover(event) {
  const point = logicalPoint(event);
  mouse = { ...point, inside: true };
  const hotspot = hitTest(point.x, point.y);
  state.hoverHotspot = hotspot?.id || null;
  if (!state.started) {
    ui.setCursor('', 0, 0, false);
    return;
  }
  let label = '';
  if (hotspot) {
    label = state.selectedItem ? `use ${state.selectedItem} on ${hotspot.label}` : hotspot.kind === 'exit' ? `go: ${hotspot.label}` : hotspot.kind === 'character' ? `talk: ${hotspot.label}` : hotspot.label;
    canvas.style.cursor = state.selectedItem ? 'cell' : 'pointer';
  } else {
    canvas.style.cursor = state.selectedItem ? 'not-allowed' : 'crosshair';
  }
  ui.setCursor(label, point.cssX, point.cssY, Boolean(label));
}

canvas.addEventListener('mousemove', updateHover);
canvas.addEventListener('mouseleave', () => {
  mouse.inside = false;
  state.hoverHotspot = null;
  ui.setCursor('', 0, 0, false);
});

canvas.addEventListener('click', (event) => {
  if (!state.started || state.journalOpen || state.endingOpen) return;
  audio.ensure();
  const point = logicalPoint(event);
  state.clickPulse = { x: point.x, y: point.y, time: performance.now() };
  state.stats.clicks += 1;

  if (state.dialogue) {
    say(state, 'Choose an answer, or press Esc to step back from the conversation.');
    return;
  }

  const hotspot = hitTest(point.x, point.y);
  if (hotspot) {
    activateHotspot(hotspot);
    return;
  }

  if (state.selectedItem) {
    say(state, 'That object needs a clearer target.');
    audio.play('bad');
    return;
  }

  if (point.y > 455) {
    state.player.targetX = Math.max(45, Math.min(1235, point.x));
    state.player.pendingAction = null;
    state.player.walking = true;
    state.player.facing = state.player.targetX >= state.player.x ? 1 : -1;
    say(state, 'Rani crosses the wet floor.');
    audio.play('click');
  } else {
    say(state, 'Rain, heat and old paint. Nothing there answers directly.');
  }
});

function cycleFocus(direction) {
  const hotspots = hotspotList();
  if (!hotspots.length) return;
  const index = hotspots.findIndex((hotspot) => hotspot.id === state.focusedHotspot);
  const next = hotspots[(index + direction + hotspots.length) % hotspots.length];
  state.focusedHotspot = next.id;
  state.hoverHotspot = next.id;
  say(state, `${next.label}. Press Enter to interact.`);
}

window.addEventListener('keydown', (event) => {
  if (!state.started) {
    if (event.key === 'Enter') beginNewGame();
    return;
  }
  if (event.key === 'Escape') {
    if (state.dialogue) state.dialogue = null;
    else if (state.journalOpen) state.journalOpen = false;
    else if (state.selectedItem) {
      state.selectedItem = null;
      say(state, 'Object put away.');
    }
    return;
  }
  if (event.key.toLowerCase() === 'j' || event.key.toLowerCase() === 'n') {
    state.journalOpen = !state.journalOpen;
    return;
  }
  if (event.key === 'Tab' || event.key === 'ArrowRight') {
    event.preventDefault();
    cycleFocus(1);
    return;
  }
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    cycleFocus(-1);
    return;
  }
  if (event.key === 'Enter' && state.focusedHotspot) {
    const hotspot = hotspotById(state.focusedHotspot);
    if (hotspot) activateHotspot(hotspot);
    return;
  }
  const digit = Number(event.key);
  if (digit >= 1 && digit <= ITEM_ORDER.length) {
    const itemId = state.inventory[digit - 1];
    if (itemId) selectInventoryItem(state, itemId);
  }
});

function updatePlayer(deltaMs) {
  const scene = SCENES[state.scene];
  state.player.y = scene.floorY;
  if (!state.player.walking) return;
  const dx = state.player.targetX - state.player.x;
  const distance = Math.abs(dx);
  if (distance < 3) {
    state.player.x = state.player.targetX;
    state.player.walking = false;
    performPendingAction();
    return;
  }
  const speed = 470 * (deltaMs / 1000);
  const step = Math.min(distance, speed);
  state.player.x += Math.sign(dx) * step;
  state.player.facing = dx >= 0 ? 1 : -1;
}

function update(time) {
  const delta = Math.min(50, time - lastFrame);
  lastFrame = time;
  updatePlayer(delta);
  if (state.toast && time > state.toastUntil) state.toast = null;
  audio.tick(time);

  paintScene(ctx, state, time);
  if (sceneFade > 0) {
    sceneFade = Math.max(0, sceneFade - delta / 450);
    ctx.fillStyle = `rgba(1, 7, 8, ${sceneFade * 0.85})`;
    ctx.fillRect(0, 0, 1280, 720);
  }
  ui.render(state);
  requestAnimationFrame(update);
}

const params = new URLSearchParams(window.location.search);
if (params.has('shot')) {
  state = applyShotMode(freshState(), params.get('shot'));
} else if (params.has('continue')) {
  continueGame();
}

console.info(`${contentCounts().scenes} scenes, ${contentCounts().hotspots} hotspots, ${contentCounts().items} inventory items, ${contentCounts().chains} puzzle chains loaded`);
requestAnimationFrame(update);
