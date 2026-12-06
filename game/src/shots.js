
function prepare(state, scene) {
  state.started = true;
  state.scene = scene;
  state.stats.startedAt = 1;
  state.player.x = 240;
  state.player.targetX = 240;
  state.player.walking = false;
  state.verbText = 'Click a hotspot. The house answers quickly.';
  return state;
}

function carry(state, items) {
  state.inventory = items.filter((item) => ITEM_ORDER.includes(item));
  return state;
}

function applyShotMode(state, shot) {
  if (shot === 'cover') {
    prepare(state, 'corridor');
    carry(state, ['skewer', 'brassKey', 'cloveTin', 'fuse', 'jamu']);
    Object.assign(state.flags, {
      keyFound: true,
      room13Open: true,
      cloveTinTaken: true,
      cabinetOpen: true,
    });
    state.player.x = 242;
    state.player.targetX = 242;
    state.player.facing = 1;
    state.selectedItem = 'fuse';
    state.hoverHotspot = 'fuseBox';
    state.focusedHotspot = 'fuseBox';
    state.clickPulse = { x: 205, y: 318, time: performance.now() - 180 };
    state.clues = [
      'The corridor fuse is cracked and must be replaced.',
      'The warped kitchen cabinet needs a thin rigid shim.',
    ];
    state.verbText = 'Use ceramic fuse on fuse box…';
    return state;
  }

  if (shot === 'dialogue') {
    prepare(state, 'porch');
    carry(state, ['skewer', 'cloveTin']);
    state.flags.skewerTaken = true;
    state.flags.cloveTinTaken = true;
    state.player.x = 292;
    state.player.targetX = 292;
    state.player.facing = 1;
    state.hoverHotspot = 'wiryoPorch';
    state.dialogue = { character: 'wiryo', nodeId: 'ledger' };
    state.clues = ['Bimo asked about a pre-dawn train.'];
    state.verbText = 'Bu Wiryo measures her words while the rain measures the porch.';
    return state;
  }

  if (shot === 'room') {
    prepare(state, 'room13');
    carry(state, ['skewer', 'brassKey', 'cloveTin', 'jamu', 'cassette', 'fishingLine']);
    Object.assign(state.flags, {
      keyFound: true,
      room13Open: true,
      cloveTinTaken: true,
      cabinetOpen: true,
      powerRestored: true,
      jamuWarm: true,
      nayaTrust: true,
      cassetteTaken: true,
      deckCleared: true,
      lineTaken: true,
    });
    state.player.x = 780;
    state.player.targetX = 780;
    state.player.facing = 1;
    state.selectedItem = 'cassette';
    state.hoverHotspot = 'tapeDeck';
    state.focusedHotspot = 'tapeDeck';
    state.clickPulse = { x: 810, y: 430, time: performance.now() - 260 };
    state.clues = [
      'Bimo hid a cassette behind the wardrobe mirror.',
      'The corridor fuse is cracked and must be replaced.',
      'Someone recently climbed the gutter pipe barefoot.',
    ];
    state.verbText = 'Use cassette tape on cassette deck…';
    return state;
  }

  if (shot === 'kitchen') {
    prepare(state, 'kitchen');
    carry(state, ['skewer', 'brassKey', 'cloveTin']);
    Object.assign(state.flags, {
      keyFound: true,
      room13Open: true,
      skewerTaken: true,
      cloveTinTaken: true,
    });
    state.player.x = 270;
    state.player.targetX = 270;
    state.player.facing = -1;
    state.selectedItem = 'cloveTin';
    state.hoverHotspot = 'wallCabinet';
    state.focusedHotspot = 'wallCabinet';
    state.clickPulse = { x: 250, y: 242, time: performance.now() - 200 };
    state.clues = ['The warped kitchen cabinet needs a thin rigid shim.'];
    state.verbText = 'Use clove cigarette tin on warped wall cabinet…';
    return state;
  }

  if (shot === 'alley') {
    prepare(state, 'alley');
    carry(state, ['skewer', 'brassKey', 'cloveTin', 'cassette', 'crank']);
    Object.assign(state.flags, {
      keyFound: true,
      room13Open: true,
      cabinetOpen: true,
      powerRestored: true,
      nayaTrust: true,
      cassetteTaken: true,
      deckCleared: true,
      cassettePlayed: true,
      damarSent: true,
      crankTaken: false,
    });
    state.player.x = 235;
    state.player.targetX = 235;
    state.player.facing = 1;
    state.selectedItem = 'skewer';
    state.hoverHotspot = 'bananaTree';
    state.focusedHotspot = 'bananaTree';
    state.clickPulse = { x: 224, y: 238, time: performance.now() - 220 };
    state.clues = [
      'A length of fishing line is tangled high in the banana tree.',
      'Fresh scratches climb the gutter pipe.',
    ];
    state.verbText = 'Use bamboo skewer on banana tree…';
    return state;
  }

  if (shot === 'roof') {
    prepare(state, 'rooftop');
    carry(state, ['skewer', 'brassKey', 'cloveTin', 'cassette', 'fishingLine', 'crank', 'roofKey']);
    Object.assign(state.flags, {
      keyFound: true,
      room13Open: true,
      cabinetOpen: true,
      powerRestored: true,
      nayaTrust: true,
      cassettePlayed: true,
      lineTaken: true,
      crankTaken: true,
      roofKeyFound: true,
      roofUnlocked: true,
    });
    state.player.x = 610;
    state.player.targetX = 610;
    state.player.facing = 1;
    state.selectedItem = 'crank';
    state.hoverHotspot = 'laundryPulley';
    state.focusedHotspot = 'laundryPulley';
    state.clickPulse = { x: 612, y: 199, time: performance.now() - 180 };
    state.clues = [
      'Bimo’s cassette points to the loose floor tile and the roof.',
      'Rope fibers are caught behind the rooftop water tank.',
    ];
    state.verbText = 'Use rusty crank on laundry pulley…';
    return state;
  }

  if (shot === 'bimo') {
    prepare(state, 'rooftop');
    carry(state, ['skewer', 'brassKey', 'cloveTin', 'cassette', 'fishingLine', 'crank', 'roofKey']);
    Object.assign(state.flags, {
      keyFound: true,
      room13Open: true,
      cabinetOpen: true,
      powerRestored: true,
      nayaTrust: true,
      cassettePlayed: true,
      lineTaken: true,
      crankTaken: true,
      roofKeyFound: true,
      roofUnlocked: true,
      pulleyRaised: true,
      bimoMet: true,
    });
    state.player.x = 820;
    state.player.targetX = 820;
    state.dialogue = { character: 'bimo', nodeId: 'start' };
    state.verbText = 'Bimo steps into the lightning.';
    return state;
  }

  if (shot === 'ending') {
    prepare(state, 'rooftop');
    carry(state, ['skewer', 'brassKey', 'cloveTin', 'cassette', 'fishingLine', 'crank', 'roofKey']);
    Object.assign(state.flags, {
      keyFound: true,
      room13Open: true,
      cloveTinTaken: true,
      cabinetOpen: true,
      powerRestored: true,
      jamuWarm: true,
      nayaTrust: true,
      cassetteTaken: true,
      deckCleared: true,
      cassettePlayed: true,
      lineTaken: true,
      crankTaken: true,
      roofKeyFound: true,
      roofUnlocked: true,
      pulleyRaised: true,
      bimoMet: true,
      endingComplete: true,
    });
    state.player.x = 760;
    state.player.targetX = 760;
    state.player.facing = 1;
    state.stats.clicks = 74;
    state.stats.hotspotsUsed = 29;
    state.stats.itemsUsed = 9;
    state.stats.dialogueChoices = 11;
    state.clues = [
      'An unsigned redevelopment notice threatens Kost Melati.',
      'Bimo’s cassette points to the loose floor tile and the roof.',
      'A batik-wrapped bundle rose behind the water tank.',
    ];
    state.verbText = 'The rain softens. The ending is written.';
    state.endingOpen = true;
    return state;
  }

  prepare(state, 'porch');
  return state;
}
