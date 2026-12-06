
const characterNames = {
  wiryo: 'Bu Wiryo',
  damar: 'Mas Damar',
  naya: 'Naya',
  bimo: 'Bimo',
};

const DIALOGUES = {
  wiryo: {
    entry(state) {
      if (state.flags.powerRestored) return 'afterPower';
      if (state.flags.room13Open) return 'afterOpen';
      return 'start';
    },
    nodes: {
      start: {
        text: 'Bimo paid his rent without a joke today. That boy would rather splash through a monsoon than be quiet. Something is wrong.',
        choices: [
          { text: 'Did he say where he was going?', next: 'where' },
          { text: 'May I look inside Room 13?', next: 'permission' },
          { text: 'What are you not telling me?', next: 'ledger' },
        ],
      },
      where: {
        text: 'He asked which train leaves before dawn. Then he bought fried shallots and forgot them on my table. Bimo never forgets food.',
        choices: [
          { text: 'A train before dawn…', next: 'train', clue: 'Bimo asked about a pre-dawn train.' },
          { text: 'Back to the house.', next: 'start' },
        ],
      },
      train: {
        text: 'If you find him, tell him running away is easy. Staying to fix things is the hard art.',
        choices: [{ text: 'I will find him first.', close: true }],
      },
      permission: {
        text: 'Room 13 is locked. I keep the master key for real emergencies, not for curious tenants. If Bimo left a way in, he meant you to find it.',
        choices: [
          { text: 'A way in?', next: 'hint' },
          { text: 'Understood.', close: true },
        ],
      },
      hint: {
        text: 'He was fishing near the front drain when the rain started. Ask Damar. And mind the jasmine — wet leaves hold secrets badly.',
        choices: [{ text: 'I will ask Damar.', close: true, clue: 'Bimo was fishing near the front drain.' }],
      },
      ledger: {
        text: 'A man in a clean shirt measured our front wall twice this week. He said “redevelopment” as if it were weather. Bimo heard him too.',
        choices: [{ text: 'That is not weather.', close: true, clue: 'A stranger measured the kost wall and spoke of redevelopment.' }],
      },
      afterOpen: {
        text: 'You opened his room? Then be respectful. A locked door is a locked heart, but an open one still belongs to somebody.',
        choices: [
          { text: 'I will treat it as evidence, not property.', close: true },
          { text: 'Did you know the power was out?', next: 'power' },
        ],
      },
      power: {
        text: 'The old fuse sulks whenever the air turns to soup. My cabinet keeps spares, if you can persuade its swollen door.',
        choices: [{ text: 'Persuasion is my hobby.', close: true, clue: 'The kitchen cabinet holds spare fuses.' }],
      },
      afterPower: {
        text: 'Light again. Good. Shadows gossip too much in this house.',
        choices: [
          { text: 'Why is Room 13 unlucky here?', next: 'thirteen' },
          { text: 'I should keep searching.', close: true },
        ],
      },
      thirteen: {
        text: 'Unlucky? No. Thirteen is only the number people blame when they do not want to count the truth.',
        choices: [{ text: 'Then I will count carefully.', close: true }],
      },
    },
  },

  damar: {
    entry(state) {
      if (state.flags.cassettePlayed) return 'afterTape';
      if (state.flags.keyFound) return 'afterKey';
      return 'start';
    },
    nodes: {
      start: {
        text: 'Mbak Rani, I did not lose Bimo’s key. It slipped. There is a difference. Rain has no respect for a man’s pockets.',
        choices: [
          { text: 'Where did it slip?', next: 'drain' },
          { text: 'Why was Bimo on the roof?', next: 'roof' },
          { text: 'You are shaking.', next: 'shaking' },
        ],
      },
      drain: {
        text: 'By the front drain. I tried chopsticks, then fingers, then prayer. Maybe one of the satay skewers is thin enough.',
        choices: [{ text: 'A skewer is worth a try.', close: true, clue: 'A satay skewer may reach the key in the drain.' }],
      },
      roof: {
        text: 'He fixed the laundry pulley and listened to the radio tower. Said height makes lies easier to hear. Then he made me promise to check the back alley.',
        choices: [{ text: 'Go check the alley now.', close: true, flag: 'damarSent', clue: 'Bimo told Damar to check the back alley.' }],
      },
      shaking: {
        text: 'A buyer wants this land. Bu Wiryo refuses. Yesterday someone photographed her ledger. Bimo followed him and came back pale as rice paper.',
        choices: [{ text: 'Who was the buyer?', next: 'buyer' }],
      },
      buyer: {
        text: 'No name. Clean shoes in dirty rain. Bimo wrote something down and hid it where only you would look. He trusts your stubbornness.',
        choices: [{ text: 'He should not trust it less tonight.', close: true, clue: 'Bimo hid evidence where Rani would look.' }],
      },
      afterKey: {
        text: 'You found it? Good. If Room 13 bites, do not blame me. I only oil the hinges.',
        choices: [
          { text: 'Any other hinges I should know?', next: 'hinges' },
          { text: 'Noted.', close: true },
        ],
      },
      hinges: {
        text: 'The roof lock eats small keys and the laundry winch is missing its crank. The warung cart borrowed it, technically forever.',
        choices: [{ text: 'Technically borrowed. Right.', close: true, clue: 'The warung cart has the laundry winch crank.' }],
      },
      afterTape: {
        text: 'Bimo planned this before the storm. If he disappears, it is because staying would endanger everyone under this roof.',
        choices: [{ text: 'Then I am going up.', close: true }],
      },
    },
  },

  naya: {
    entry(state) {
      if (state.flags.nayaTrust) return 'trusted';
      if (state.flags.jamuWarm) return 'waiting';
      return 'cold';
    },
    nodes: {
      cold: {
        text: 'Sorry — cough. I cannot talk in this damp air. My throat feels like someone stored sandpaper in it.',
        choices: [
          { text: 'You need something warm.', close: true, clue: 'Naya needs something warm for her throat.' },
          { text: 'Did you hear Bimo tonight?', next: 'heard' },
        ],
      },
      heard: {
        text: 'Tape hiss. Then the roof door. Then nothing. But I am not much use until my throat stops burning.',
        choices: [{ text: 'I will be back.', close: true }],
      },
      waiting: {
        text: 'Is that jamu? Bu Wiryo’s turmeric kind?',
        choices: [
          { text: 'Drink. Then tell me what you heard.', next: 'gift', flag: 'jamuGiven', consume: 'jamu' },
          { text: 'Not yet.', close: true },
        ],
      },
      gift: {
        text: 'Hot, bitter, perfect. Bimo said you would come. He hid a cassette behind the wardrobe mirror — the tape deck is temperamental, so clear its little wheel first.',
        choices: [{ text: 'Behind the mirror. Clear the wheel.', close: true, flag: 'nayaTrust', clue: 'Bimo hid a cassette behind the wardrobe mirror.' }],
      },
      trusted: {
        text: 'Bimo watched the men who watched this house. He said one tenant had to vanish loudly so the rest could stay quietly.',
        choices: [
          { text: 'Why you?', next: 'whyNaya' },
          { text: 'Keep your door open tonight.', close: true },
        ],
      },
      whyNaya: {
        text: 'Because I cough loudly and lie badly. He knew you would make me talk. It was his way of pointing you upward.',
        choices: [{ text: 'Then upward it is.', close: true }],
      },
    },
  },

  bimo: {
    entry() {
      return 'start';
    },
    nodes: {
      start: {
        text: 'You were faster than the rain, Rani. I hoped you would be.',
        choices: [
          { text: 'You planned to disappear.', next: 'plan' },
          { text: 'Explain before you vanish.', next: 'plan' },
        ],
      },
      plan: {
        text: 'The buyer forged Bu Wiryo’s signature. I photographed the original ledger and their bribe book. At dawn the copies must reach the land office.',
        choices: [
          { text: 'Why not tell us?', next: 'why' },
          { text: 'Give me the evidence.', next: 'evidence' },
        ],
      },
      why: {
        text: 'Because they watch the brave ones first. Tonight they watch Bimo the tenant. Tomorrow they chase Bimo the rumor, while the real papers travel in a tenant’s laundry bag.',
        choices: [{ text: 'So Room 13 stays empty.', next: 'farewell' }],
      },
      evidence: {
        text: 'Already packed. All I need is a witness who knows the truth and chooses when to speak.',
        choices: [{ text: 'Then I am your witness.', next: 'farewell' }],
      },
      farewell: {
        text: 'Keep the kost loud after I am gone. A house full of noise is harder to steal.',
        choices: [{ text: 'Go. I will keep it loud.', close: true, endGame: true }],
      },
    },
  },
};

function characterName(id) {
  return characterNames[id] || id;
}

function openDialogue(state, characterId) {
  const tree = DIALOGUES[characterId];
  if (!tree) return false;
  const nodeId = tree.entry(state);
  state.dialogue = { character: characterId, nodeId };
  state.stats.dialogueChoices += 0;
  return true;
}

function dialogueNode(state) {
  if (!state.dialogue) return null;
  return DIALOGUES[state.dialogue.character]?.nodes[state.dialogue.nodeId] || null;
}

function chooseDialogue(state, choiceIndex, hooks = {}) {
  if (!state.dialogue) return null;
  const node = dialogueNode(state);
  const choice = node?.choices?.[choiceIndex];
  if (!choice) return null;
  state.stats.dialogueChoices += 1;
  if (choice.flag) setFlag(state, choice.flag, true);
  if (choice.clue) addClue(state, choice.clue);
  if (choice.consume && hooks.consumeItem) hooks.consumeItem(choice.consume);
  if (choice.next) {
    state.dialogue.nodeId = choice.next;
  } else if (choice.close) {
    state.dialogue = null;
  }
  if (choice.endGame) {
    state.dialogue = null;
    setFlag(state, 'endingComplete', true);
    state.endingOpen = true;
  }
  return choice;
}
