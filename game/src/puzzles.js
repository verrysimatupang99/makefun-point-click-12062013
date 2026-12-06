
function rewardItem(state, itemId, hooks, text) {
  if (!addItem(state, itemId)) {
    say(state, `You already carry the ${ITEMS[itemId].name}.`);
    return;
  }
  hooks.sound?.('take');
  showToast(state, `Taken: ${ITEMS[itemId].name}`, 'gain');
  say(state, text);
}

function rewardClue(state, text, clue) {
  const fresh = addClue(state, clue);
  say(state, text);
  if (fresh) showToast(state, 'Notebook updated', 'clue', 1800);
}

function wrongUse(state, itemId, hotspot) {
  const item = ITEMS[itemId]?.name || 'that';
  const target = hotspot.label.toLowerCase();
  const responses = {
    brassKey: `The ${item} does not belong to the ${target}.`,
    roofKey: `The ${item} is slim, bright and clearly made for a roof lock — not the ${target}.`,
    cassette: `The cassette has one audience: a machine that can remember sound.`,
    fuse: `The fuse wants a fuse box, not the ${target}.`,
    jamu: `Jamu is for throats and kettles, not the ${target}.`,
    skewer: `The skewer bends toward gaps, grilles and tight machinery. The ${target} is not one of those.`,
    fishingLine: `The line trembles, waiting for a narrow gap worth fishing.`,
    crank: `The crank needs a square winch shaft. The ${target} offers none.`,
    cloveTin: `The flat tin is a useful shim, but not here.`,
  };
  say(state, responses[itemId] || `Using ${item} on the ${target} changes nothing.`);
}

function completeUse(state, text, hooks) {
  state.stats.itemsUsed += 1;
  state.selectedItem = null;
  hooks.sound?.('use');
  say(state, text);
}

function useItemOnHotspot(state, itemId, hotspot, hooks) {
  const id = hotspot.id;

  if (itemId === 'skewer' && id === 'drain') {
    if (state.flags.keyFound) {
      say(state, 'The drain gives up only black water now.');
      return;
    }
    setFlag(state, 'keyFound', true);
    completeUse(state, 'The skewer levers the grille. One careful lift — and a bent brass key comes up dripping.', hooks);
    rewardItem(state, 'brassKey', hooks, 'The key teeth are clogged with rain grit, but the stamped 13 is unmistakable.');
    return;
  }

  if (itemId === 'brassKey' && id === 'door13') {
    if (state.flags.room13Open) {
      say(state, 'Room 13 is already unlocked.');
      return;
    }
    setFlag(state, 'room13Open', true);
    completeUse(state, 'The bent key resists, then turns with a small brass click. Room 13 opens inward.', hooks);
    showToast(state, 'Chain 1 complete: Room 13 is open', 'chain');
    return;
  }

  if (itemId === 'cloveTin' && id === 'wallCabinet') {
    if (state.flags.cabinetOpen) {
      say(state, 'The cabinet hangs open, exhaling turmeric dust.');
      return;
    }
    setFlag(state, 'cabinetOpen', true);
    completeUse(state, 'The tin slips into the swollen seam. A twist, a wooden sigh, and the cabinet opens.', hooks);
    rewardItem(state, 'fuse', hooks, 'Inside: a ceramic fuse wrapped in blue tape.');
    rewardItem(state, 'jamu', hooks, 'Behind it waits a paper sachet of Bu Wiryo’s turmeric jamu.');
    return;
  }

  if (itemId === 'fuse' && id === 'fuseBox') {
    if (state.flags.powerRestored) {
      say(state, 'The new fuse is already holding the corridor together.');
      return;
    }
    setFlag(state, 'powerRestored', true);
    removeItem(state, 'fuse');
    completeUse(state, 'You seat the ceramic fuse. The tube light stutters twice, then Room 13 glows amber through its door crack.', hooks);
    showToast(state, 'Chain 2 complete: power restored', 'chain');
    hooks.sound?.('power');
    return;
  }

  if (itemId === 'jamu' && id === 'stoveKettle') {
    if (state.flags.jamuWarm) {
      say(state, 'The jamu is already warm and fragrant.');
      return;
    }
    setFlag(state, 'jamuWarm', true);
    completeUse(state, 'The kettle exhales. Turmeric and tamarind bloom into a glass of warm jamu.', hooks);
    return;
  }

  if (itemId === 'jamu' && id === 'nayaCorridor') {
    if (!state.flags.jamuWarm) {
      say(state, 'Naya needs it warm; the dry sachet would only make her cough worse.');
      return;
    }
    state.dialogue = { character: 'naya', nodeId: 'waiting' };
    state.stats.itemsUsed += 1;
    state.selectedItem = null;
    say(state, 'You offer the warm jamu to Naya.');
    return;
  }

  if (itemId === 'skewer' && id === 'tapeDeck') {
    if (state.flags.deckCleared) {
      say(state, 'The deck’s pinch wheel is already clear.');
      return;
    }
    setFlag(state, 'deckCleared', true);
    completeUse(state, 'You tease a knot of brown tape from the pinch wheel. The cassette deck is ready to remember.', hooks);
    return;
  }

  if (itemId === 'cassette' && id === 'tapeDeck') {
    if (!state.flags.deckCleared) {
      say(state, 'The deck would eat the tape unless its sticky little wheel is cleared first.');
      return;
    }
    if (state.flags.cassettePlayed) {
      say(state, 'Bimo’s message has already been played.');
      return;
    }
    setFlag(state, 'cassettePlayed', true);
    completeUse(state, 'The tape hisses. Bimo’s voice: “Rani — look where the floor keeps its coldest square. Fish deep. Then go up before midnight.”', hooks);
    addClue(state, 'Bimo’s cassette points to the loose floor tile and the roof.');
    showToast(state, 'Chain 3 complete: Bimo’s message found', 'chain');
    hooks.sound?.('tape');
    return;
  }

  if (itemId === 'skewer' && id === 'bananaTree') {
    if (state.flags.lineTaken) {
      say(state, 'Only rain and banana leaves remain overhead.');
      return;
    }
    setFlag(state, 'lineTaken', true);
    completeUse(state, 'You hook the pale filament tangled in the banana ribs. It spills down in a long, strong loop.', hooks);
    rewardItem(state, 'fishingLine', hooks, 'Fishing line, nearly invisible and very useful.');
    return;
  }

  if (itemId === 'fishingLine' && id === 'looseTile') {
    if (!state.flags.cassettePlayed) {
      say(state, 'The tile is loose, but you do not yet know what to fish for.');
      return;
    }
    if (state.flags.roofKeyFound) {
      say(state, 'The cavity under the tile is empty now.');
      return;
    }
    setFlag(state, 'roofKeyFound', true);
    completeUse(state, 'The line sinks into the black gap. You lift gently until a silver key emerges on a loop of tape.', hooks);
    rewardItem(state, 'roofKey', hooks, 'A silver key labelled ATAP — roof.');
    return;
  }

  if (itemId === 'roofKey' && id === 'roofDoor') {
    if (state.flags.roofUnlocked) {
      say(state, 'The roof stair door is already unlocked.');
      return;
    }
    setFlag(state, 'roofUnlocked', true);
    completeUse(state, 'The silver key turns once. Wet night air slides down the stairwell.', hooks);
    showToast(state, 'The roof is open', 'chain');
    return;
  }

  if (itemId === 'crank' && id === 'laundryPulley') {
    if (state.flags.pulleyRaised) {
      say(state, 'The pulley already holds Bimo’s bundle above the roofline.');
      return;
    }
    setFlag(state, 'pulleyRaised', true);
    completeUse(state, 'The crank bites the square shaft. You turn through rust and rain until a batik-wrapped bundle rises from behind the water tank.', hooks);
    addClue(state, 'A batik-wrapped bundle rose behind the water tank.');
    showToast(state, 'Something moved at the roof edge', 'clue');
    return;
  }

  wrongUse(state, itemId, hotspot);
}

function interactHotspot(state, hotspot, hooks) {
  state.stats.hotspotsUsed += 1;

  if (hotspot.kind === 'character') {
    openDialogue(state, hotspot.character);
    hooks.sound?.('talk');
    return;
  }

  if (hotspot.kind === 'exit') {
    if (hotspot.id === 'door13' && !state.flags.room13Open) {
      say(state, state.inventory.includes('brassKey') ? 'Room 13 is locked. The bent brass key in your inventory looks promising.' : 'Room 13 is locked. No keyhole improvisation, not without a key.');
      return;
    }
    if (hotspot.id === 'roofDoor' && !state.flags.roofUnlocked) {
      say(state, state.inventory.includes('roofKey') ? 'The roof stair door has a narrow silver keyhole.' : 'The roof stair door is locked with a small bright padlock.');
      return;
    }
    hooks.changeScene?.(hotspot.target, hotspot.id);
    return;
  }

  switch (hotspot.id) {
    case 'drain':
      if (state.flags.keyFound) say(state, 'The drain gulps rain and small city secrets. Its useful secret is already in your pocket.');
      else rewardClue(state, 'Something brass glints below the grille, just beyond finger reach.', 'A brass key glints inside the front storm drain.');
      break;
    case 'jasmine':
      rewardClue(state, 'Rain has flattened the jasmine sideways toward the drain. One stem is snapped at key height.', 'A snapped jasmine stem points toward the storm drain.');
      break;
    case 'motorbike':
      if (!state.inventory.includes('cloveTin') && !state.flags.cloveTinTaken) {
        setFlag(state, 'cloveTinTaken', true);
        rewardItem(state, 'cloveTin', hooks, 'Under the motorbike’s cracked seat strap you find a flat clove cigarette tin.');
      } else {
        say(state, 'Damar’s motorbike ticks as it cools. Its seat strap is empty now.');
      }
      break;
    case 'wallCabinet':
      if (state.flags.cabinetOpen) say(state, 'Inside the open cabinet: turmeric dust, old receipts, and a clean space where the fuse lay.');
      else rewardClue(state, 'The cabinet door is swollen shut. A thin rigid shim could persuade the seam.', 'The warped kitchen cabinet needs a thin rigid shim.');
      break;
    case 'stoveKettle':
      if (state.flags.jamuWarm) say(state, 'The kettle ticks beside the warm glass of jamu, steam threading upward.');
      else say(state, state.inventory.includes('jamu') ? 'The kettle is already hot. Use the jamu sachet here.' : 'A blue flame murmurs under the kettle. Bu Wiryo keeps this stove ready for jamu and gossip.');
      break;
    case 'utensilRack':
      if (!state.inventory.includes('skewer') && !state.flags.skewerTaken) {
        setFlag(state, 'skewerTaken', true);
        rewardItem(state, 'skewer', hooks, 'You slide one long bamboo skewer from the satay bundle.');
      } else {
        say(state, 'Skewers, ladles and a rice paddle knock softly in the kitchen heat.');
      }
      break;
    case 'fuseBox':
      if (state.flags.powerRestored) say(state, 'The new ceramic fuse glows faintly warm. The corridor light is steady.');
      else rewardClue(state, 'The fuse box smells of scorched dust. The ceramic fuse inside is cracked clean through.', 'The corridor fuse is cracked and must be replaced.');
      break;
    case 'noticeBoard':
      rewardClue(state, 'Between lost laundry notices: a typed letter offering to “redevelop Kost Melati within thirty days.” No signature, only a red thumbprint.', 'An unsigned redevelopment notice threatens Kost Melati.');
      break;
    case 'tapeDeck':
      if (state.flags.cassettePlayed) say(state, 'The cassette deck is still warm from Bimo’s voice.');
      else if (state.flags.deckCleared) say(state, 'The deck is clear and waiting for a cassette.');
      else say(state, 'The cassette deck’s pinch wheel is tangled with a scab of brown tape.');
      break;
    case 'mirror':
      if (!state.flags.powerRestored) {
        say(state, 'The mirror returns only a black rectangle. Search after the power is restored.');
      } else if (state.flags.nayaTrust && !state.flags.cassetteTaken) {
        setFlag(state, 'cassetteTaken', true);
        rewardItem(state, 'cassette', hooks, 'Behind the mirror edge your fingers find a cassette taped flat to the wardrobe back.');
      } else if (state.flags.cassetteTaken) {
        say(state, 'The mirror now reflects only you, the rain light, and a room missing its tenant.');
      } else {
        rewardClue(state, 'The wardrobe mirror sits a finger-width crooked, but you need a reason to pry behind someone’s things.', 'The wardrobe mirror is crooked; Naya may know why.');
      }
      break;
    case 'looseTile':
      if (state.flags.roofKeyFound) say(state, 'The loose tile sits flush again, its secret spent.');
      else if (state.flags.cassettePlayed) rewardClue(state, 'The tile is cold and loose. The black seam beneath it drops deeper than your fingers.', 'The loose tile hides a deep narrow cavity.');
      else say(state, 'One tile clicks underfoot. Probably the same humid floor every cheap room in Java inherits.');
      break;
    case 'bed':
      rewardClue(state, 'Under the pillow: a train timetable, the 04:10 to Surabaya circled twice in blue pencil.', 'Bimo circled the 04:10 train to Surabaya.');
      break;
    case 'window':
      rewardClue(state, 'Beyond the bars, the rooftop laundry lines move like wet telegraph wires. Something pale is tied high near the water tank.', 'Something pale hangs near the rooftop water tank.');
      break;
    case 'warungCart':
      if (!state.inventory.includes('crank') && !state.flags.crankTaken) {
        setFlag(state, 'crankTaken', true);
        rewardItem(state, 'crank', hooks, 'The warung cart’s folded awning hides a removable rusty crank.');
      } else {
        say(state, 'The cart smells of rain-cooled oil. Its awning is lashed down for the night.');
      }
      break;
    case 'bananaTree':
      if (state.flags.lineTaken) say(state, 'The banana leaves applaud wetly, empty-handed now.');
      else rewardClue(state, 'High in the banana ribs, a pale filament flashes whenever lightning moves.', 'A length of fishing line is tangled high in the banana tree.');
      break;
    case 'cat':
      setFlag(state, 'catNoticed', true);
      rewardClue(state, 'The orange cat is dry beneath the cart. It stares pointedly at fresh scratches on the gutter pipe.', 'Fresh scratches climb the gutter pipe.');
      break;
    case 'gutter':
      rewardClue(state, 'Paint has been scratched from the gutter pipe in alternating arcs — someone climbed it recently, carefully and barefoot.', 'Someone recently climbed the gutter pipe barefoot.');
      break;
    case 'waterTank':
      rewardClue(state, 'The water tank drum is hollow at the top. Behind it, rope fibers catch the amber light.', 'Rope fibers are caught behind the rooftop water tank.');
      break;
    case 'laundryPulley':
      if (state.flags.pulleyRaised) say(state, 'The batik bundle sways above the roofline, knotted tight against the rain.');
      else say(state, state.inventory.includes('crank') ? 'The pulley shaft is square and empty. The rusty crank should fit it.' : 'The laundry pulley is missing its crank; the ropes disappear behind the water tank.');
      break;
    case 'antenna':
      rewardClue(state, 'The antenna cable has been wrapped with blue tape in three short dashes: a signal marker, not a repair.', 'Blue tape marks the antenna cable in three short dashes.');
      break;
    case 'roofEdge':
      if (state.flags.endingComplete) {
        say(state, 'The roof edge is empty now. Rain closes over Bimo’s footprints.');
      } else if (state.flags.pulleyRaised && !state.flags.bimoMet) {
        setFlag(state, 'bimoMet', true);
        state.dialogue = { character: 'bimo', nodeId: 'start' };
        hooks.sound?.('thunder');
        say(state, 'A shape unfolds from behind the laundry line. Bimo steps into the lightning.');
      } else if (state.flags.pulleyRaised) {
        state.dialogue = { character: 'bimo', nodeId: 'start' };
      } else {
        rewardClue(state, 'From the roof edge, the gang is a black ribbon. The pre-dawn train whistles once, far away.', 'The city already sounds like morning from the roof.');
      }
      break;
    default:
      say(state, `${hotspot.label}: rain, heat and use have all left their marks.`);
      break;
  }
}
