
const SAVE_KEY = 'kost-no-13-save-v1';

function freshState() {
  return {
    version: 1,
    started: false,
    scene: 'porch',
    previousScene: null,
    inventory: [],
    selectedItem: null,
    flags: {},
    clues: [],
    dialogue: null,
    journalOpen: false,
    endingOpen: false,
    soundOn: true,
    focusedHotspot: null,
    hoverHotspot: null,
    verbText: 'Click a hotspot. The house answers quickly.',
    toast: null,
    toastUntil: 0,
    clickPulse: null,
    player: {
      x: 230,
      y: 592,
      targetX: 230,
      facing: 1,
      walking: false,
      pendingAction: null,
    },
    stats: {
      clicks: 0,
      hotspotsUsed: 0,
      itemsUsed: 0,
      dialogueChoices: 0,
      startedAt: 0,
    },
  };
}

function cloneForSave(state) {
  return {
    version: 1,
    started: state.started,
    scene: state.scene,
    inventory: state.inventory.slice(),
    flags: { ...state.flags },
    clues: state.clues.slice(),
    soundOn: state.soundOn,
    playerX: Math.round(state.player.x),
    stats: { ...state.stats },
  };
}

function saveGame(state) {
  if (!state.started) return false;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(cloneForSave(state)));
    return true;
  } catch {
    return false;
  }
}

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || data.version !== 1) return null;
    const state = freshState();
    state.started = true;
    state.scene = data.scene || 'porch';
    state.inventory = Array.isArray(data.inventory) ? data.inventory.filter(Boolean) : [];
    state.flags = data.flags && typeof data.flags === 'object' ? data.flags : {};
    state.clues = Array.isArray(data.clues) ? data.clues.filter(Boolean) : [];
    state.soundOn = data.soundOn !== false;
    state.player.x = Number.isFinite(data.playerX) ? data.playerX : 230;
    state.player.targetX = state.player.x;
    state.player.y = 592;
    state.stats = { ...state.stats, ...(data.stats || {}) };
    state.verbText = 'Save restored. The rain kept your place.';
    return state;
  } catch {
    return null;
  }
}

function hasSave() {
  try {
    return localStorage.getItem(SAVE_KEY) !== null;
  } catch {
    return false;
  }
}

function clearSave() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // localStorage may be unavailable under strict embedding; restart still works in memory.
  }
}

function setFlag(state, flag, value = true) {
  if (state.flags[flag] === value) return false;
  state.flags[flag] = value;
  return true;
}

function addItem(state, itemId) {
  if (state.inventory.includes(itemId)) return false;
  state.inventory.push(itemId);
  return true;
}

function removeItem(state, itemId) {
  const index = state.inventory.indexOf(itemId);
  if (index === -1) return false;
  state.inventory.splice(index, 1);
  if (state.selectedItem === itemId) state.selectedItem = null;
  return true;
}

function addClue(state, clue) {
  if (!clue || state.clues.includes(clue)) return false;
  state.clues.push(clue);
  return true;
}

function objectiveStatus(state) {
  return OBJECTIVES.map((objective) => ({
    ...objective,
    done: Boolean(state.flags[objective.doneFlag]),
    active: !state.flags[objective.doneFlag] && OBJECTIVES.findIndex((o) => !state.flags[o.doneFlag]) === OBJECTIVES.findIndex((o) => o.id === objective.id),
  }));
}

function currentObjective(state) {
  return OBJECTIVES.find((objective) => !state.flags[objective.doneFlag]) || null;
}

function showToast(state, text, tone = 'info', duration = 2500) {
  state.toast = { text, tone };
  state.toastUntil = performance.now() + duration;
}

function say(state, text) {
  state.verbText = text;
}
