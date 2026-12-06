/* Emberwick — game state, hotspot logic, puzzles, endings and screenshot staging.
   Click a hotspot to act; click an inventory object, then a hotspot, to use it;
   click flint, then the candle, to light it. */
'use strict';

const state = {
  room: 'lane',
  inv: [],
  selected: null,
  flags: {},
  lanterns: 0,
  visited: new Set(['lane']),
  clicks: 0,
  ended: null,
};

function has(id) { return state.inv.includes(id); }
function give(id) {
  if (!has(id)) state.inv.push(id);
  state.selected = null;
  renderInventory(state);
  showToast('Picked up: ' + ITEMS[id].name);
}
function lightLantern(which) {
  if (state.flags['lit_' + which]) { sayKey('lanternAlready'); return; }
  state.flags['lit_' + which] = true;
  state.lanterns++;
  sayKey('lanternLit');
  renderHud(state);
}

function travel(room) {
  state.room = room;
  state.selected = null;
  state.visited.add(room);
  renderScene(state);
}

/* ---- inventory: select, or combine flint + candle to light it ---- */
function onInventoryClick(id) {
  state.clicks++;
  if (state.selected && state.selected !== id) {
    const a = state.selected, b = id;
    if ((a === 'flint' && b === 'candle') || (a === 'candle' && b === 'flint')) {
      if (!state.flags.candleLit) {
        state.flags.candleLit = true;
        state.selected = null;
        sayKey('candleLit');
        renderInventory(state);
      } else {
        sayKey('needFlint');
      }
      return;
    }
    state.selected = null;
    sayKey('useNothing');
    renderInventory(state);
    return;
  }
  state.selected = state.selected === id ? null : id;
  if (state.selected) showToast(ITEMS[id].name + ' selected — click where to use it.');
  renderInventory(state);
}

/* ---- hotspots ---- */
function onHotspot(id) {
  state.clicks++;
  const sel = state.selected;
  state.selected = null;
  renderInventory(state);
  const use = (item) => sel === item;

  switch (id) {
    case 'marta':
      if (!state.flags.metMarta) {
        state.flags.metMarta = true;
        give('key');
        sayKey('martaFirst');
      } else sayKey('martaAgain');
      break;

    case 'cart':
      if (!state.flags.gotFlint) {
        state.flags.gotFlint = true;
        give('flint');
        sayKey('cartFirst');
      } else sayKey('cartAgain');
      break;

    case 'milldoor':
      if (state.flags.doorOpen) { travel('mill'); break; }
      if (use('key')) {
        state.flags.doorOpen = true;
        sayKey('doorOpen');
        setTimeout(() => travel('mill'), 900);
      } else sayKey('doorLocked');
      break;

    case 'lanternpost':
      if (state.flags.candleLit && use('candle')) lightLantern('lane');
      else if (state.flags['lit_lane']) sayKey('lanternAlready');
      else sayKey('lanternLaneDark');
      break;

    case 'shrinepath':
      if (state.flags.riddleSolved) travel('shrine');
      else sayKey('shrineLocked');
      break;

    case 'barrel':
      if (!state.flags.gotOil) {
        state.flags.gotOil = true;
        give('oil');
        sayKey('barrelFirst');
      } else sayKey('barrelAgain');
      break;

    case 'workbench':
      if (!state.flags.gotCandle) {
        state.flags.gotCandle = true;
        give('candle');
        sayKey('benchFirst');
      } else sayKey('benchAgain');
      break;

    case 'wheel':
      if (!state.flags.wheelOiled) {
        if (use('oil')) {
          state.flags.wheelOiled = true;
          state.flags.nibAppears = true;
          sayKey('wheelOiled');
          renderScene(state);
        } else sayKey('wheelDry');
      } else sayKey('wheelTurned');
      break;

    case 'loft':
      if (!state.flags.wheelOiled) { sayKey('wheelDry'); break; }
      if (!state.flags.candleLit) { sayKey('loftDark'); break; }
      if (!state.flags.gotEmber) {
        state.flags.gotEmber = true;
        state.flags.hasEmber = true;
        give('ember');
        sayKey('loftFound');
        renderScene(state);
      } else sayKey('loftEmpty');
      break;

    case 'milllantern':
      if (state.flags.candleLit && use('candle')) lightLantern('mill');
      else if (state.flags['lit_mill']) sayKey('lanternAlready');
      else sayKey('lanternLaneDark');
      break;

    case 'nib':
    case 'nibgate':
      if (state.flags.riddleSolved) { sayKey('nibRight'); break; }
      askRiddle();
      break;

    case 'pillar':
      sayKey('pillar');
      break;

    case 'brazier':
      if (state.flags.litGreat) { sayKey('lanternAlready'); break; }
      if (!has('ember')) { sayKey('brazierEmpty'); break; }
      if (!state.flags.emberPlaced) {
        state.flags.emberPlaced = true;
        sayKey('brazierEmber');
        break;
      }
      if (!state.flags.oilPoured) {
        if (use('oil')) { state.flags.oilPoured = true; sayKey('brazierOil'); }
        else say('WREN', 'The ember is in place. It needs oil poured over the wick first.');
        break;
      }
      if (use('flint')) {
        state.flags.litGreat = true;
        state.lanterns++;
        sayKey('brazierDone');
        renderHud(state);
        setTimeout(() => askEnding(), 1200);
      } else say('WREN', 'Oil glistens over the wick. One spark from a flint would light it.');
      break;

    case 'backlane': travel('lane'); break;
    case 'backmill': travel('mill'); break;

    default:
      sayKey('useNothing');
  }
}

function askRiddle() {
  sayChoices('NIB', DIALOGUE.nibRiddle[1], [
    { label: 'A shadow', onPick: () => {
        state.flags.riddleSolved = true;
        give('charm');
        sayKey('nibRight');
        renderScene(state);
      } },
    { label: 'A ghost', onPick: () => sayKey('nibWrong') },
    { label: 'The wind', onPick: () => sayKey('nibWrong') },
  ]);
}

function askEnding() {
  sayChoices('NARRATOR', 'The Great Lantern blazes. Nib hovers in the gold light, hopeful and afraid. What does Wren do?', [
    { label: 'Free Nib — let him go', onPick: () => endGame('free') },
    { label: 'Keep a sliver of ember', onPick: () => endGame('keep') },
  ]);
}

function endGame(kind) {
  state.ended = kind;
  showEnding(state, kind);
}

/* ---- deterministic staged states for screenshots (the game's own code) ---- */
function applyShot(shot) {
  if (shot === 'cover') {
    // Mid-action in the mill: wheel oiled, candle lit, inventory full, Nib present.
    state.room = 'mill';
    state.inv = ['key', 'flint', 'oil', 'candle'];
    state.flags = { metMarta: true, gotFlint: true, gotOil: true, gotCandle: true,
      doorOpen: true, wheelOiled: true, candleLit: true, nibAppears: true };
    state.lanterns = 1;
    state.visited = new Set(['lane', 'mill']);
    say('NIB', 'Squeak! So the little keeper found my hiding spot. Answer me this, and the shrine path is yours…');
  } else if (shot === 'lane') {
    state.room = 'lane';
    state.inv = ['key', 'flint'];
    state.flags = { metMarta: true, gotFlint: true };
    sayKey('martaFirst');
  } else if (shot === 'shrine') {
    // Final puzzle: ember in hand, riddle solved, brazier waiting.
    state.room = 'shrine';
    state.inv = ['flint', 'oil', 'ember', 'charm'];
    state.flags = { metMarta: true, gotFlint: true, gotOil: true, gotCandle: true,
      doorOpen: true, wheelOiled: true, candleLit: true, gotEmber: true, hasEmber: true,
      riddleSolved: true, emberPlaced: true, oilPoured: true };
    state.lanterns = 2;
    state.visited = new Set(['lane', 'mill', 'shrine']);
    say('WREN', 'The ember is in place and the oil glistens. One spark from my flint, and the dawn comes home.');
  } else if (shot === 'ending') {
    state.room = 'shrine';
    state.inv = ['flint', 'oil', 'ember', 'charm'];
    state.flags = { litGreat: true };
    state.lanterns = 3;
    state.visited = new Set(['lane', 'mill', 'shrine']);
    state.clicks = 41;
    renderScene(state);
    sayKey('brazierDone');
    showEnding(state, 'free');
    return;
  }
  renderScene(state);
}

/* ---- boot ---- */
document.getElementById('play-again').addEventListener('click', () => location.reload());
document.getElementById('scene').addEventListener('click', () => {
  if (!state.flags.clickedScene) {
    state.flags.clickedScene = true;
    say('NARRATOR', 'Click the glowing hotspots — talk, pick up, and use what you carry.');
  }
});

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) applyShot(shot);
else {
  renderScene(state);
  sayKey('intro');
}
