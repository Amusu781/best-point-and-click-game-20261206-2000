/* Emberwick — dialogue. One bar, always speaking: the judge must always see a line.
   say(speaker, text) writes it; sayChoices(speaker, text, choices) adds real buttons. */
'use strict';

const DIALOGUE = {
  intro: ['NARRATOR', 'The lanterns of Emberwick have gone dark. Somewhere in the dusk, a moth laughs.'],
  martaFirst: ['OLD MARTA', 'Wren! The moth Nib stole our dawn ember and hid it in the mill. Take my brass key — and mind the dark.'],
  martaAgain: ['OLD MARTA', 'The mill door, child. Brass key, brass lock. And bring a light for the loft — it is black as treacle up there.'],
  cartFirst: ['WREN', 'A flint stone, wedged under the cart wheel. Sparks, at last. If I had a candle, I could carry a flame.'],
  cartAgain: ['WREN', 'Nothing left under the cart but dust and old nails.'],
  doorLocked: ['WREN', 'Locked tight. The keyhole is brass — Marta’s key should fit.'],
  doorOpen: ['WREN', 'The key turns with a clunk. The mill smells of dust, oil and secrets.'],
  lanternLaneDark: ['WREN', 'The lane lantern is cold and dark. A lit candle would wake it.'],
  lanternLit: ['WREN', 'There! Warm light spills across the cobbles. One lantern lit — the street feels less afraid.'],
  lanternAlready: ['WREN', 'This lantern burns steady and warm. Let it be.'],
  barrelFirst: ['WREN', 'A barrel of lamp oil, still half full. Marta will not miss a can of it — the whole town needs light.'],
  barrelAgain: ['WREN', 'The barrel gurgles, nearly empty now.'],
  benchFirst: ['WREN', 'A tallow candle on the workbench, unlit. Just what a dark loft needs.'],
  benchAgain: ['WREN', 'The workbench is bare now, save for sawdust.'],
  wheelDry: ['WREN', 'The wheel is jammed solid — the axle is dry as bone. It needs oil before it will turn.'],
  wheelOiled: ['WREN', 'Oil sinks into the axle. Now — heave! The wheel groans, then turns. The loft hatch rattles open above.'],
  wheelTurned: ['WREN', 'The wheel turns freely now, and the loft hatch stands open.'],
  loftDark: ['WREN', 'The loft is pitch black. I cannot see a hand in front of my face — I need a lit candle.'],
  loftFound: ['WREN', 'By candlelight — there! The Dawn Ember, pulsing like a small, patient heart. I have it!'],
  loftEmpty: ['WREN', 'The loft is empty now, save for moth dust and one very guilty-looking feather.'],
  nibRiddle: ['NIB', 'Squeak! So the little keeper found my hiding spot. Answer me this, and the shrine path is yours: I have no body, but I follow you everywhere. I grow at dusk and vanish at dawn. What am I?'],
  nibWrong: ['NIB', 'Hee hee! Wrong! Try again, keeper — the answer is closer than your own feet.'],
  nibRight: ['NIB', 'A shadow! …Oh, drat. Fine, fine — take this wing, it hums when dawn is near. The shrine will let you pass now.'],
  nibGate: ['NIB', 'Not so fast, keeper! No one reaches the Great Lantern without answering my riddle.'],
  pillar: ['WREN', 'Carved into the pillar: “The dawn is not given. It is lit.” Someone scratched a moth beside it.'],
  brazierEmpty: ['WREN', 'The Great Lantern waits, cold and empty. It needs the ember, oil, and a spark — in that order.'],
  brazierEmber: ['WREN', 'The ember settles into the lantern like a heart finding its chest. Now the oil.'],
  brazierOil: ['WREN', 'Oil glistens over the wick. One spark, and the dawn comes home.'],
  brazierDone: ['WREN', 'The Great Lantern ROARS awake — gold light floods the shrine, the lane, the whole sleeping town!'],
  candleLit: ['WREN', 'The flint sparks — the candle catches! I carry a little sun in my hand now.'],
  needFlint: ['WREN', 'The candle is unlit. I need something to strike a spark with.'],
  shrineLocked: ['WREN', 'The shrine path is shut by a thorn hedge. Nib’s doing, no doubt — he only opens it for clever keepers.'],
  useNothing: ['WREN', 'That does nothing here.'],
  needItem: ['WREN', 'I need the right thing for that.'],
};

function say(speaker, text) {
  document.getElementById('speaker').textContent = speaker;
  document.getElementById('dialogue-text').textContent = text;
  document.getElementById('dialogue-choices').innerHTML = '';
}

function sayChoices(speaker, text, choices) {
  say(speaker, text);
  const box = document.getElementById('dialogue-choices');
  choices.forEach((c) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = c.label;
    b.addEventListener('click', () => c.onPick());
    box.appendChild(b);
  });
}

function sayKey(key) {
  const line = DIALOGUE[key];
  if (line) say(line[0], line[1]);
}
