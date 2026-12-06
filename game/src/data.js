const GAME_TITLE = 'Kost No. 13';
const GAME_SUBTITLE = 'A humid boarding-house mystery in 6 scenes, 36 hotspots, 9 item puzzles and 4 linked chains';

const ITEM_ORDER = [
  'skewer',
  'brassKey',
  'cloveTin',
  'fuse',
  'jamu',
  'cassette',
  'fishingLine',
  'crank',
  'roofKey',
];

const ITEMS = {
  skewer: {
    name: 'bamboo skewer',
    short: 'skewer',
    hue: '#c79a58',
    description: 'A satay skewer, springy and long enough to reach places fingers should not.',
  },
  brassKey: {
    name: 'bent brass key',
    short: 'key 13',
    hue: '#d8aa4f',
    description: 'A heavy key stamped 13, bowed as if it has been forced before.',
  },
  cloveTin: {
    name: 'clove cigarette tin',
    short: 'clove tin',
    hue: '#a64f36',
    description: 'A flat kretek tin. Empty, rigid and still smelling faintly of cloves.',
  },
  fuse: {
    name: 'ceramic fuse',
    short: 'fuse',
    hue: '#e7dcc1',
    description: 'An old ceramic fuse wrapped in tape marked with blue ink.',
  },
  jamu: {
    name: 'jamu sachet',
    short: 'jamu',
    hue: '#c97728',
    description: 'Turmeric, tamarind and palm sugar in a paper sachet from Bu Wiryo’s cabinet.',
  },
  cassette: {
    name: 'cassette tape',
    short: 'cassette',
    hue: '#49656b',
    description: 'A hand-labelled cassette: “For Rani, if the rain gets loud.”',
  },
  fishingLine: {
    name: 'fishing line',
    short: 'line',
    hue: '#b9d9d2',
    description: 'Nylon fishing line, nearly invisible and still strong.',
  },
  crank: {
    name: 'rusty crank',
    short: 'crank',
    hue: '#9a5a36',
    description: 'A removable winch handle from the warung cart, orange with rust but sound.',
  },
  roofKey: {
    name: 'silver roof key',
    short: 'roof key',
    hue: '#c8d6d0',
    description: 'A narrow silver key taped to a bit of card that reads ATAP — roof.',
  },
};

const SCENE_ORDER = ['porch', 'kitchen', 'corridor', 'room13', 'alley', 'rooftop'];

const SCENES = {
  porch: {
    title: 'Front porch',
    subtitle: 'serambi · rain over the gang',
    floorY: 592,
    entryX: 230,
    palette: ['#071e22', '#183a34', '#d18a45'],
    hotspots: [
      { id: 'drain', label: 'storm drain', kind: 'object', x: 82, y: 590, w: 170, h: 62, walkX: 190 },
      { id: 'jasmine', label: 'jasmine pot', kind: 'object', x: 1002, y: 418, w: 156, h: 185, walkX: 1030 },
      { id: 'motorbike', label: "Damar's motorbike", kind: 'object', x: 716, y: 424, w: 250, h: 160, walkX: 805 },
      { id: 'wiryoPorch', label: 'Bu Wiryo', kind: 'character', character: 'wiryo', x: 330, y: 360, w: 132, h: 205, walkX: 292 },
      { id: 'frontDoor', label: 'front door', kind: 'exit', target: 'corridor', x: 546, y: 240, w: 170, h: 325, walkX: 625 },
    ],
  },
  kitchen: {
    title: 'Communal kitchen',
    subtitle: 'dapur bersama · steam and turmeric',
    floorY: 598,
    entryX: 180,
    palette: ['#0a2424', '#315044', '#e0a24e'],
    hotspots: [
      { id: 'damarKitchen', label: 'Mas Damar', kind: 'character', character: 'damar', x: 890, y: 360, w: 142, h: 220, walkX: 875 },
      { id: 'wallCabinet', label: 'warped wall cabinet', kind: 'object', x: 138, y: 156, w: 248, h: 168, walkX: 270 },
      { id: 'stoveKettle', label: 'stove and kettle', kind: 'object', x: 478, y: 390, w: 250, h: 155, walkX: 590 },
      { id: 'utensilRack', label: 'utensil rack', kind: 'object', x: 760, y: 150, w: 215, h: 190, walkX: 820 },
      { id: 'frontArch', label: 'front archway', kind: 'exit', target: 'porch', x: 8, y: 245, w: 105, h: 335, walkX: 92 },
      { id: 'rearDoor', label: 'rear doorway', kind: 'exit', target: 'alley', x: 1110, y: 245, w: 126, h: 330, walkX: 1148 },
    ],
  },
  corridor: {
    title: 'Upstairs corridor',
    subtitle: 'lorong · tube light and wet slippers',
    floorY: 602,
    entryX: 180,
    palette: ['#07191e', '#234343', '#e6b15e'],
    hotspots: [
      { id: 'nayaCorridor', label: 'Naya', kind: 'character', character: 'naya', x: 875, y: 355, w: 145, h: 218, walkX: 855 },
      { id: 'fuseBox', label: 'fuse box', kind: 'object', x: 142, y: 240, w: 125, h: 158, walkX: 240 },
      { id: 'noticeBoard', label: 'notice board', kind: 'object', x: 322, y: 218, w: 168, h: 154, walkX: 400 },
      { id: 'door13', label: 'Room 13 door', kind: 'exit', target: 'room13', x: 583, y: 228, w: 160, h: 345, walkX: 655 },
      { id: 'roofDoor', label: 'roof stair door', kind: 'exit', target: 'rooftop', x: 1082, y: 220, w: 130, h: 350, walkX: 1115 },
      { id: 'kitchenStairs', label: 'stairs to kitchen', kind: 'exit', target: 'kitchen', x: 12, y: 552, w: 198, h: 128, walkX: 125 },
    ],
  },
  room13: {
    title: 'Room 13',
    subtitle: 'kamar Bimo · a narrow room that answers slowly',
    floorY: 610,
    entryX: 180,
    palette: ['#081d20', '#334039', '#d9a44c'],
    hotspots: [
      { id: 'tapeDeck', label: 'cassette deck', kind: 'object', x: 720, y: 390, w: 180, h: 98, walkX: 780 },
      { id: 'mirror', label: 'mirrored wardrobe', kind: 'object', x: 988, y: 195, w: 170, h: 352, walkX: 1038 },
      { id: 'looseTile', label: 'loose floor tile', kind: 'object', x: 488, y: 578, w: 142, h: 62, walkX: 548 },
      { id: 'bed', label: 'narrow bed', kind: 'object', x: 112, y: 412, w: 338, h: 152, walkX: 330 },
      { id: 'window', label: 'barred window', kind: 'object', x: 506, y: 145, w: 185, h: 195, walkX: 560 },
      { id: 'roomDoor', label: 'door to corridor', kind: 'exit', target: 'corridor', x: 8, y: 232, w: 108, h: 344, walkX: 92 },
    ],
  },
  alley: {
    title: 'Back alley',
    subtitle: 'gang belakang · banana leaves and runoff',
    floorY: 620,
    entryX: 170,
    palette: ['#061b1e', '#273d32', '#c9813f'],
    hotspots: [
      { id: 'warungCart', label: 'warung cart', kind: 'object', x: 736, y: 395, w: 275, h: 177, walkX: 835 },
      { id: 'bananaTree', label: 'banana tree', kind: 'object', x: 96, y: 155, w: 220, h: 390, walkX: 235 },
      { id: 'cat', label: 'orange cat', kind: 'object', x: 535, y: 548, w: 120, h: 73, walkX: 565 },
      { id: 'gutter', label: 'gutter pipe', kind: 'object', x: 1082, y: 108, w: 85, h: 458, walkX: 1070 },
      { id: 'backDoor', label: 'back door', kind: 'exit', target: 'kitchen', x: 406, y: 280, w: 122, h: 304, walkX: 445 },
    ],
  },
  rooftop: {
    title: 'Rooftop',
    subtitle: 'atap · wet concrete above the city',
    floorY: 610,
    entryX: 190,
    palette: ['#071c25', '#253f44', '#e1aa55'],
    hotspots: [
      { id: 'waterTank', label: 'water tank', kind: 'object', x: 98, y: 210, w: 245, h: 310, walkX: 260 },
      { id: 'laundryPulley', label: 'laundry pulley', kind: 'object', x: 485, y: 205, w: 280, h: 240, walkX: 610 },
      { id: 'antenna', label: 'radio antenna', kind: 'object', x: 990, y: 95, w: 170, h: 360, walkX: 1030 },
      { id: 'roofEdge', label: 'roof edge', kind: 'object', x: 760, y: 505, w: 390, h: 105, walkX: 870 },
      { id: 'stairwell', label: 'stairwell', kind: 'exit', target: 'corridor', x: 365, y: 350, w: 152, h: 245, walkX: 430 },
    ],
  },
};

const EXTRA_CHARACTER_HOTSPOTS = [
  { scene: 'kitchen', id: 'wiryoKitchen', label: 'Bu Wiryo', kind: 'character', character: 'wiryo', x: 310, y: 355, w: 135, h: 220, walkX: 350, whenFlag: 'keyFound' },
  { scene: 'alley', id: 'damarAlley', label: 'Mas Damar', kind: 'character', character: 'damar', x: 645, y: 380, w: 130, h: 205, walkX: 690, whenFlag: 'damarSent' },
  { scene: 'rooftop', id: 'nayaRooftop', label: 'Naya', kind: 'character', character: 'naya', x: 520, y: 352, w: 142, h: 220, walkX: 545, whenFlag: 'pulleyRaised' },
];

const OBJECTIVES = [
  {
    id: 'enter13',
    chain: 'Chain 1 · the key in the drain',
    text: 'Find a way into Room 13 before the rain washes the trail away.',
    doneFlag: 'room13Open',
  },
  {
    id: 'light13',
    chain: 'Chain 2 · light for a locked room',
    text: 'Restore power, then search Bimo’s room for what he could not pack.',
    doneFlag: 'powerRestored',
  },
  {
    id: 'tape13',
    chain: 'Chain 3 · the cassette that remembers',
    text: 'Win Naya’s trust and play the cassette Bimo hid for you.',
    doneFlag: 'cassettePlayed',
  },
  {
    id: 'roof13',
    chain: 'Chain 4 · the roof signal',
    text: 'Reach the rooftop and raise whatever Bimo left above the city.',
    doneFlag: 'endingComplete',
  },
];

const CHARACTER_NOTES = {
  wiryo: 'Bu Wiryo — landlady, ledger-keeper, sharper than the rain.',
  damar: 'Mas Damar — caretaker and ojek driver, loyal when cornered.',
  naya: 'Naya — tenant of Room 12, observant behind her cough.',
};

function hotspotsFor(sceneId, flags) {
  const base = SCENES[sceneId].hotspots.slice().filter((hotspot) => {
    if (hotspot.id === 'wiryoPorch' && flags.keyFound) return false;
    if (hotspot.id === 'damarKitchen' && flags.damarSent) return false;
    if (hotspot.id === 'nayaCorridor' && flags.pulleyRaised) return false;
    return true;
  });
  for (const extra of EXTRA_CHARACTER_HOTSPOTS) {
    if (extra.scene !== sceneId) continue;
    if (flags[extra.whenFlag]) base.push({ ...extra });
  }
  return base;
}

function totalHotspotCount() {
  return Object.values(SCENES).reduce((sum, scene) => sum + scene.hotspots.length, 0) + EXTRA_CHARACTER_HOTSPOTS.length;
}

function contentCounts() {
  return {
    scenes: SCENE_ORDER.length,
    hotspots: totalHotspotCount(),
    items: ITEM_ORDER.length,
    chains: OBJECTIVES.length,
  };
}
