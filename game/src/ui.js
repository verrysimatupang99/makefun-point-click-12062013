
function button(label, className, onClick) {
  const element = document.createElement('button');
  element.type = 'button';
  element.className = className;
  element.textContent = label;
  element.addEventListener('click', (event) => {
    event.stopPropagation();
    onClick(event);
  });
  return element;
}

function clear(element) {
  element.replaceChildren();
}

class GameUi {
  constructor(elements, handlers) {
    this.elements = elements;
    this.handlers = handlers;
    this.cache = new Map();
  }

  changed(key, value) {
    if (this.cache.get(key) === value) return false;
    this.cache.set(key, value);
    return true;
  }

  render(state) {
    this.renderStart(state);
    this.renderHud(state);
    this.renderInventory(state);
    this.renderDialogue(state);
    this.renderJournal(state);
    this.renderToast(state);
    this.renderEnding(state);
  }

  renderStart(state) {
    const root = this.elements.start;
    const signature = `${state.started}:${hasSave()}`;
    if (!this.changed('start', signature)) return;
    clear(root);
    root.classList.toggle('visible', !state.started);
    if (state.started) return;

    const card = document.createElement('section');
    card.className = 'start-card';
    const counts = contentCounts();
    card.innerHTML = `
      <p class="kicker">one wet night · one missing tenant</p>
      <h1>${GAME_TITLE}</h1>
      <p class="subtitle">${GAME_SUBTITLE}</p>
      <p class="intro">Rain presses against Kost Melati. Bimo of Room 13 is planning to vanish before dawn, and every tenant knows one piece of why. Click to walk, select inventory objects, combine them with the house, and follow the truth upward.</p>
      <div class="count-grid" aria-label="Game content counts">
        <span><b>${counts.scenes}</b> scenes</span>
        <span><b>${counts.hotspots}</b> hotspots</span>
        <span><b>${counts.items}</b> item puzzles</span>
        <span><b>${counts.chains}</b> linked chains</span>
      </div>`;
    const row = document.createElement('div');
    row.className = 'start-actions';
    row.appendChild(button('Begin the night', 'primary', () => this.handlers.newGame()));
    if (hasSave()) row.appendChild(button('Continue', 'secondary', () => this.handlers.continueGame()));
    card.appendChild(row);
    const help = document.createElement('p');
    help.className = 'control-line';
    help.textContent = 'Mouse: walk/use · 1–9: select items · J: notebook · Esc: cancel/close · sound starts after first click';
    card.appendChild(help);
    root.appendChild(card);
  }

  renderHud(state) {
    const root = this.elements.hud;
    const objective = currentObjective(state);
    const scene = SCENES[state.scene];
    const text = `${scene.title}|${scene.subtitle}|${objective?.id || 'done'}|${state.verbText}|${state.soundOn}|${state.selectedItem}`;
    if (!this.changed('hud', text)) return;
    clear(root);
    root.innerHTML = `
      <div class="scene-plate">
        <span class="scene-name">${scene.title}</span>
        <span class="scene-subtitle">${scene.subtitle}</span>
      </div>
      <div class="objective-note">
        <span class="note-pin"></span>
        <b>${objective ? objective.chain : 'Case complete'}</b>
        <span>${objective ? objective.text : 'Room 13 is empty. The kost remains loud.'}</span>
      </div>
      <div class="verb-line">${state.verbText}</div>`;
    const controls = document.createElement('nav');
    controls.className = 'hud-controls';
    controls.appendChild(button('Notebook J', 'chip', () => this.handlers.toggleJournal()));
    controls.appendChild(button(state.soundOn ? 'Sound on' : 'Sound off', 'chip', () => this.handlers.toggleSound()));
    controls.appendChild(button('Restart', 'chip danger', () => this.handlers.restart()));
    root.appendChild(controls);
  }

  renderInventory(state) {
    const signature = `${state.inventory.join(',')}|${state.selectedItem}|${state.flags.jamuWarm ? 1 : 0}`;
    if (!this.changed('inventory', signature)) return;
    renderInventory(state, this.elements.inventory, (itemId) => this.handlers.selectItem(itemId));
  }

  renderDialogue(state) {
    const root = this.elements.dialogue;
    const node = dialogueNode(state);
    const signature = state.dialogue ? `${state.dialogue.character}:${state.dialogue.nodeId}` : 'closed';
    if (!this.changed('dialogue', signature)) return;
    clear(root);
    root.classList.toggle('visible', Boolean(node));
    root.classList.remove('left', 'right');
    if (!node) return;
    const speakerSpot = hotspotsFor(state.scene, state.flags).find((hotspot) => hotspot.character === state.dialogue.character);
    const speakerX = speakerSpot ? speakerSpot.x + speakerSpot.w / 2 : state.dialogue.character === 'bimo' ? 940 : 640;
    root.classList.add(speakerX < 640 ? 'right' : 'left');

    const panel = document.createElement('section');
    panel.className = 'dialogue-panel';
    const portrait = document.createElement('canvas');
    portrait.width = 92;
    portrait.height = 92;
    portrait.className = 'portrait';
    drawPortrait(portrait, state.dialogue.character);
    panel.appendChild(portrait);

    const body = document.createElement('div');
    body.className = 'dialogue-body';
    const name = document.createElement('h2');
    name.textContent = characterName(state.dialogue.character);
    const line = document.createElement('p');
    line.textContent = node.text;
    body.append(name, line);

    const choices = document.createElement('div');
    choices.className = 'dialogue-choices';
    node.choices.forEach((choice, index) => {
      choices.appendChild(button(choice.text, 'choice', () => this.handlers.chooseDialogue(index)));
    });
    body.appendChild(choices);
    panel.appendChild(body);
    root.appendChild(panel);
  }

  renderJournal(state) {
    const root = this.elements.journal;
    const signature = `${state.journalOpen}|${state.clues.join('|')}|${OBJECTIVES.map((o) => state.flags[o.doneFlag] ? 1 : 0).join('')}|${state.inventory.join(',')}`;
    if (!this.changed('journal', signature)) return;
    clear(root);
    root.classList.toggle('visible', state.journalOpen);
    root.setAttribute('aria-hidden', state.journalOpen ? 'false' : 'true');
    if (!state.journalOpen) return;

    const counts = contentCounts();
    const panel = document.createElement('section');
    panel.className = 'journal-panel';
    const head = document.createElement('header');
    head.innerHTML = `<span>Rani’s notebook</span><b>${counts.scenes} scenes · ${counts.hotspots} hotspots · ${counts.items} item puzzles · ${counts.chains} chains</b>`;
    head.appendChild(button('Close', 'chip', () => this.handlers.toggleJournal()));
    panel.appendChild(head);

    const objectiveList = document.createElement('ol');
    objectiveList.className = 'objective-list';
    for (const objective of objectiveStatus(state)) {
      const row = document.createElement('li');
      row.className = objective.done ? 'done' : objective.active ? 'active' : '';
      row.innerHTML = `<b>${objective.chain}</b><span>${objective.text}</span>`;
      objectiveList.appendChild(row);
    }
    panel.appendChild(objectiveList);

    const clues = document.createElement('div');
    clues.className = 'clue-list';
    clues.innerHTML = '<h3>Clues noticed</h3>';
    if (!state.clues.length) {
      const empty = document.createElement('p');
      empty.textContent = 'No clues yet. The house rewards close looking.';
      clues.appendChild(empty);
    } else {
      const ul = document.createElement('ul');
      for (const clue of state.clues) {
        const li = document.createElement('li');
        li.textContent = clue;
        ul.appendChild(li);
      }
      clues.appendChild(ul);
    }
    panel.appendChild(clues);

    const people = document.createElement('div');
    people.className = 'people-list';
    people.innerHTML = '<h3>People who remember</h3>';
    for (const [id, note] of Object.entries(CHARACTER_NOTES)) {
      const p = document.createElement('p');
      p.textContent = note;
      people.appendChild(p);
    }
    panel.appendChild(people);

    const items = document.createElement('div');
    items.className = 'item-notes';
    items.innerHTML = '<h3>Inventory notes</h3>';
    if (!state.inventory.length) items.innerHTML += '<p>No objects carried yet.</p>';
    for (const itemId of state.inventory) {
      const p = document.createElement('p');
      p.innerHTML = `<b>${itemDisplayName(state, itemId)}</b> — ${itemDescription(state, itemId)}`;
      items.appendChild(p);
    }
    panel.appendChild(items);
    root.appendChild(panel);
  }

  renderToast(state) {
    const root = this.elements.toast;
    const signature = state.toast ? `${state.toast.text}:${state.toastUntil}` : 'none';
    if (!this.changed('toast', signature)) return;
    clear(root);
    if (!state.toast || performance.now() > state.toastUntil) return;
    const note = document.createElement('div');
    note.className = `toast ${state.toast.tone}`;
    note.textContent = state.toast.text;
    root.appendChild(note);
  }

  renderEnding(state) {
    const root = this.elements.ending;
    const signature = `${state.endingOpen}|${state.stats.clicks}|${state.stats.itemsUsed}`;
    if (!this.changed('ending', signature)) return;
    clear(root);
    root.classList.toggle('visible', state.endingOpen);
    if (!state.endingOpen) return;

    const panel = document.createElement('section');
    panel.className = 'ending-panel';
    const minutes = Math.max(1, Math.round((performance.now() - (state.stats.startedAt || performance.now())) / 60000));
    panel.innerHTML = `
      <p class="kicker">ending</p>
      <h2>The Empty Room Stays Loud</h2>
      <p>At dawn, Room 13 is empty. Bu Wiryo’s ledger is safe, Naya keeps her door open, Damar oils the roof lock twice, and Rani knows exactly when to speak.</p>
      <p class="ending-stats">${state.stats.hotspotsUsed} hotspot interactions · ${state.stats.itemsUsed} inventory uses · ${state.stats.dialogueChoices} dialogue choices · ${minutes} minute${minutes === 1 ? '' : 's'} in the rain</p>`;
    const row = document.createElement('div');
    row.className = 'start-actions';
    row.appendChild(button('Play again', 'primary', () => this.handlers.restart()));
    row.appendChild(button('Look around the ending', 'secondary', () => this.handlers.closeEnding()));
    panel.appendChild(row);
    root.appendChild(panel);
  }

  setCursor(text, x, y, visible) {
    const root = this.elements.cursor;
    root.textContent = text;
    root.style.transform = `translate(${x + 16}px, ${y + 18}px)`;
    root.classList.toggle('visible', visible);
  }
}
