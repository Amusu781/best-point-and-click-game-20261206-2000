/* Emberwick — rendering: scene, hotspots, character, inventory strip, HUD, toast. */
'use strict';

let toastTimer = null;

function renderScene(state) {
  const scene = SCENES[state.room];
  const sceneEl = document.getElementById('scene');
  sceneEl.className = 'room-' + state.room;
  document.getElementById('scene-mid').innerHTML = BACKDROPS[state.room];
  const charEl = document.getElementById('character');
  charEl.innerHTML = CHARACTER_SVG;
  // Wren stands where she does not cover a hotspot: left in lane and shrine,
  // right in the mill (the barrel and workbench own the left side there).
  charEl.style.left = state.room === 'mill' ? '1020px' : '90px';

  const box = document.getElementById('hotspots');
  box.innerHTML = '';
  scene.hotspots.forEach((h) => {
    if (h.hiddenUntil && !state.flags[h.hiddenUntil]) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hotspot';
    btn.style.left = h.x + '%';
    btn.style.top = h.y + '%';
    btn.dataset.hotspot = h.id;
    btn.setAttribute('aria-label', h.label);
    btn.innerHTML = `<span class="ring">${h.glyph}</span><span class="tag">${h.label}</span>`;
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      onHotspot(h.id);
    });
    box.appendChild(btn);
    if (h.figure === 'marta') {
      const fig = document.createElement('div');
      fig.style.cssText = `position:absolute;left:${h.x + 7}%;top:${h.y - 16}%;width:110px;height:190px;z-index:4;pointer-events:none;transform:translate(-50%,-50%)`;
      fig.innerHTML = MARTA_SVG;
      box.appendChild(fig);
    }
    if (h.id === 'nib' || h.id === 'nibgate') {
      const fig = document.createElement('div');
      fig.style.cssText = `position:absolute;left:${h.x}%;top:${h.y - 9}%;width:96px;height:80px;z-index:4;pointer-events:none;transform:translate(-50%,-50%)`;
      fig.innerHTML = NIB_SVG;
      box.appendChild(fig);
    }
  });

  document.getElementById('objective-text').textContent = scene.objective;
  renderHud(state);
  renderInventory(state);
}

function renderHud(state) {
  const lit = state.lanterns;
  document.getElementById('lantern-dots').innerHTML =
    `<span class="lbl">LANTERNS</span>` +
    [0, 1, 2].map((i) => `<span class="dot${i < lit ? ' lit' : ''}"></span>`).join('') +
    `<span> ${lit}/3 lit</span>`;
  const order = ['lane', 'mill', 'shrine'];
  const here = order.indexOf(state.room);
  document.getElementById('room-dots').innerHTML =
    `<span class="lbl">ROOMS</span>` +
    order.map((r, i) => `<span class="dot${i === here ? ' here' : ''}${state.visited.has(r) && i !== here ? ' done' : ''}" title="${SCENES[r].name}"></span>`).join('');
}

function renderInventory(state) {
  const slots = document.getElementById('inventory-slots');
  slots.innerHTML = '';
  const maxSlots = 6;
  for (let i = 0; i < maxSlots; i++) {
    const id = state.inv[i];
    const div = document.createElement('div');
    if (!id) {
      div.className = 'slot empty';
      div.innerHTML = `<span class="name">— empty —</span>`;
    } else {
      const item = ITEMS[id];
      const name = id === 'candle' && state.flags.candleLit ? 'Lit Candle' : item.name;
      div.className = 'slot filled' + (state.selected === id ? ' selected' : '');
      div.title = item.desc;
      div.innerHTML = `<span class="icon">${item.icon}</span><span class="name">${name}</span>`;
      div.addEventListener('click', () => onInventoryClick(id));
    }
    slots.appendChild(div);
  }
}

function showToast(text) {
  const t = document.getElementById('toast');
  t.textContent = text;
  t.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

function showEnding(state, kind) {
  const overlay = document.getElementById('ending');
  const good = kind === 'free';
  document.getElementById('ending-kicker').textContent = good
    ? 'ENDING 1 OF 2 · THE DAWN FREED'
    : 'ENDING 2 OF 2 · THE EMBER KEPT';
  document.getElementById('ending-title').textContent = good
    ? 'Dawn Breaks Over Emberwick'
    : 'A Small, Warm Secret';
  document.getElementById('ending-text').textContent = good
    ? 'Wren frees Nib, and the little moth weeps golden light — dawn spills over the rooftops, the lanterns sing, and Emberwick wakes to its brightest morning in a hundred years. Nib stays on, as the town’s tiniest, proudest lantern-keeper.'
    : 'Wren keeps a sliver of the ember in her pocket, just in case. The Great Lantern burns, the town wakes — and on the darkest nights, a small warm glow follows the keeper home. Nib pretends to be furious. He is not.';
  document.getElementById('ending-stats').textContent =
    `3 rooms explored · 7 puzzles solved · ${state.lanterns}/3 lanterns lit · ${state.clicks} clicks`;
  overlay.hidden = false;
}
