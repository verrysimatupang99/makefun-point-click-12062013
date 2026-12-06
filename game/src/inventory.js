
function svgWrap(inner, hue) {
  return `<svg viewBox="0 0 64 64" role="img" aria-hidden="true"><rect x="5" y="5" width="54" height="54" rx="12" fill="#0a1d1f" stroke="${hue}" stroke-width="2" opacity=".94"/>${inner}</svg>`;
}

function itemIcon(itemId) {
  switch (itemId) {
    case 'skewer':
      return svgWrap('<path d="M17 49 L48 15" stroke="#c79a58" stroke-width="5" stroke-linecap="round"/><path d="M42 15 l7-4-3 8" fill="#e3c184"/><circle cx="20" cy="47" r="4" fill="#7c4c2e"/>', ITEMS.skewer.hue);
    case 'brassKey':
      return svgWrap('<circle cx="24" cy="27" r="9" fill="none" stroke="#d8aa4f" stroke-width="5"/><path d="M31 32 L48 48M40 41l6-5M44 45l5-4" stroke="#d8aa4f" stroke-width="5" stroke-linecap="round"/>', ITEMS.brassKey.hue);
    case 'cloveTin':
      return svgWrap('<rect x="15" y="20" width="34" height="25" rx="5" fill="#823d30" stroke="#d08a61" stroke-width="3"/><path d="M19 27h26M22 36c7-5 14 5 22-2" stroke="#e7c176" stroke-width="2" fill="none"/><circle cx="45" cy="24" r="3" fill="#3b1d18"/>', ITEMS.cloveTin.hue);
    case 'fuse':
      return svgWrap('<rect x="20" y="22" width="24" height="21" rx="7" fill="#e7dcc1"/><path d="M16 32h48" stroke="#4c6564" stroke-width="5" stroke-linecap="round"/><path d="M25 22v21M39 22v21" stroke="#a27d4c" stroke-width="3"/>', ITEMS.fuse.hue);
    case 'jamu':
      return svgWrap('<path d="M18 18h28l-4 31H22z" fill="#c97728" stroke="#edbf70" stroke-width="3"/><path d="M22 25c8 5 14-4 21 3" stroke="#612f1f" stroke-width="3" fill="none"/><circle cx="32" cy="38" r="5" fill="#f0c568"/>', ITEMS.jamu.hue);
    case 'cassette':
      return svgWrap('<rect x="12" y="19" width="40" height="28" rx="4" fill="#49656b" stroke="#9ebbb5" stroke-width="3"/><circle cx="24" cy="32" r="6" fill="#0c2022" stroke="#d5c68e" stroke-width="2"/><circle cx="40" cy="32" r="6" fill="#0c2022" stroke="#d5c68e" stroke-width="2"/><path d="M20 43h24l-5-8H25z" fill="#132f32"/>', ITEMS.cassette.hue);
    case 'fishingLine':
      return svgWrap('<path d="M18 15c22 5 3 21 25 27 14 4 1 16-13 7" fill="none" stroke="#b9d9d2" stroke-width="3"/><circle cx="20" cy="17" r="5" fill="none" stroke="#e4f2ec" stroke-width="2"/><path d="M43 45l8 6" stroke="#d6a84f" stroke-width="4" stroke-linecap="round"/>', ITEMS.fishingLine.hue);
    case 'crank':
      return svgWrap('<path d="M20 45V22h14" fill="none" stroke="#9a5a36" stroke-width="7" stroke-linecap="round"/><circle cx="41" cy="22" r="7" fill="#46291f" stroke="#cf8651" stroke-width="3"/><path d="M16 45h13" stroke="#cf8651" stroke-width="5" stroke-linecap="round"/>', ITEMS.crank.hue);
    case 'roofKey':
      return svgWrap('<circle cx="25" cy="24" r="10" fill="none" stroke="#c8d6d0" stroke-width="4"/><path d="M31 32l17 17M38 39l7-6M42 43l6-5" stroke="#c8d6d0" stroke-width="4" stroke-linecap="round"/><path d="M20 17l9 9" stroke="#8da69f" stroke-width="2"/>', ITEMS.roofKey.hue);
    default:
      return svgWrap('<circle cx="32" cy="32" r="12" fill="#d9b36a"/>', '#d9b36a');
  }
}

function itemDisplayName(state, itemId) {
  if (itemId === 'jamu' && state.flags.jamuWarm) return 'warm jamu';
  return ITEMS[itemId]?.name || itemId;
}

function itemDescription(state, itemId) {
  if (itemId === 'jamu' && state.flags.jamuWarm) return 'A glass of warm turmeric jamu, fragrant enough to cut through the wet night.';
  return ITEMS[itemId]?.description || '';
}

function renderInventory(state, root, onSelect) {
  root.innerHTML = '';
  const title = document.createElement('div');
  title.className = 'inventory-title';
  const counts = contentCounts();
  title.textContent = `${state.inventory.length ? 'inventory' : 'inventory empty — look closely'} · ${counts.scenes} scenes · ${counts.hotspots} hotspots · ${counts.items} item puzzles · ${counts.chains} chains`;
  root.appendChild(title);

  const strip = document.createElement('div');
  strip.className = 'inventory-strip';
  root.appendChild(strip);

  for (let slot = 0; slot < ITEM_ORDER.length; slot++) {
    const itemId = state.inventory[slot];
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'inventory-cell';
    cell.dataset.slot = String(slot + 1);
    if (!itemId) {
      cell.classList.add('empty');
      cell.innerHTML = '<span class="slot-number">' + (slot + 1) + '</span>';
      cell.disabled = true;
    } else {
      if (state.selectedItem === itemId) cell.classList.add('selected');
      cell.innerHTML = `${itemIcon(itemId)}<span class="slot-number">${slot + 1}</span><span class="item-label">${ITEMS[itemId].short}</span>`;
      cell.title = itemDescription(state, itemId);
      cell.addEventListener('click', (event) => {
        event.stopPropagation();
        onSelect(itemId);
      });
    }
    strip.appendChild(cell);
  }
}

function selectInventoryItem(state, itemId) {
  if (state.selectedItem === itemId) {
    state.selectedItem = null;
    say(state, `${ITEMS[itemId].name} put away.`);
    return;
  }
  state.selectedItem = itemId;
  say(state, `Use ${itemDisplayName(state, itemId)} on…`);
}
