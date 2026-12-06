/* Emberwick — inventory items. Each item is a name, a short description and a
   hand-drawn inline SVG icon (no image files, no network). */
'use strict';

const ITEMS = {
  key: {
    name: 'Brass Key',
    desc: 'Heavy, warm to the touch. It smells faintly of mill dust.',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="15" cy="15" r="9" fill="none" stroke="#e8b64c" stroke-width="5"/>
      <rect x="21" y="19" width="6" height="22" rx="2" fill="#e8b64c" transform="rotate(-38 24 30)"/>
      <rect x="30" y="34" width="9" height="4" rx="1" fill="#e8b64c" transform="rotate(-38 34 36)"/>
      <rect x="33" y="40" width="8" height="4" rx="1" fill="#e8b64c" transform="rotate(-38 37 42)"/>
    </svg>`,
  },
  flint: {
    name: 'Flint Stone',
    desc: 'A sharp grey flint. Strike it right and it throws sparks.',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M10 38 L18 8 L34 12 L40 30 L28 42 Z" fill="#9aa3ad" stroke="#5d6670" stroke-width="2"/>
      <path d="M18 8 L26 22 L14 30 Z" fill="#c3ccd4"/>
      <path d="M30 14 L38 26 L32 20 Z" fill="#7d8791"/>
    </svg>`,
  },
  oil: {
    name: 'Oil Can',
    desc: 'Marta’s best lamp oil. It sloshes, thick and golden.',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M12 20 h20 v20 a4 4 0 0 1 -4 4 h-12 a4 4 0 0 1 -4 -4 z" fill="#b5762e" stroke="#7a4a12" stroke-width="2"/>
      <path d="M32 22 L42 12 L44 16 L36 26 Z" fill="#d99a3c" stroke="#7a4a12" stroke-width="1.5"/>
      <rect x="18" y="12" width="8" height="8" rx="2" fill="#d99a3c" stroke="#7a4a12" stroke-width="1.5"/>
      <circle cx="22" cy="30" r="5" fill="#f4c95d"/>
    </svg>`,
  },
  candle: {
    name: 'Tallow Candle',
    desc: 'A stub of candle, unlit. It smells of beeswax and old prayers.',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="19" y="18" width="10" height="24" rx="2" fill="#f2e3c0" stroke="#c9b183" stroke-width="1.5"/>
      <path d="M24 6 C28 11 28 14 24 17 C20 14 20 11 24 6 Z" fill="#ffcf4d" stroke="#e07b00" stroke-width="1"/>
      <rect x="23" y="15" width="2" height="4" fill="#5d4a26"/>
      <ellipse cx="24" cy="44" rx="12" ry="2.5" fill="#c9b183"/>
    </svg>`,
  },
  ember: {
    name: 'Dawn Ember',
    desc: 'The stolen ember. It pulses like a small, patient heart.',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="15" fill="#ff7a2e"/>
      <circle cx="24" cy="24" r="10" fill="#ffb52e"/>
      <circle cx="24" cy="24" r="5" fill="#fff3b0"/>
      <path d="M24 4 L27 12 L21 12 Z" fill="#ffcf4d"/>
      <path d="M24 44 L27 36 L21 36 Z" fill="#ffcf4d"/>
      <path d="M4 24 L12 21 L12 27 Z" fill="#ffcf4d"/>
      <path d="M44 24 L36 21 L36 27 Z" fill="#ffcf4d"/>
    </svg>`,
  },
  charm: {
    name: 'Mothwing Charm',
    desc: 'A wing Nib shed in thanks. It hums softly when dawn is near.',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 24 C14 6 4 8 6 20 C7 28 16 30 24 24 Z" fill="#b78ae0" stroke="#6d3fb0" stroke-width="1.5"/>
      <path d="M24 24 C34 6 44 8 42 20 C41 28 32 30 24 24 Z" fill="#9a6ad0" stroke="#6d3fb0" stroke-width="1.5"/>
      <circle cx="14" cy="17" r="3" fill="#ffe9a8"/>
      <circle cx="34" cy="17" r="3" fill="#ffe9a8"/>
      <path d="M24 24 L24 40" stroke="#6d3fb0" stroke-width="2"/>
    </svg>`,
  },
};
