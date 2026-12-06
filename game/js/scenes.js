/* Emberwick — scene data: three rooms, painted SVG backdrops and hotspots.
   Hotspot glyphs are plain text so they render identically everywhere:
   ! talk · ★ pick up · ◆ use / puzzle · » travel. */
'use strict';

/* Painted backdrop for each room, drawn as inline SVG over the CSS sky. */
const BACKDROPS = {
  lane: `<svg viewBox="0 0 1280 520" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
    <circle cx="1010" cy="70" r="52" fill="#ffe9a8" opacity="0.95"/>
    <circle cx="1010" cy="70" r="86" fill="#ffe9a8" opacity="0.18"/>
    <g fill="#2a1e45"><path d="M0 210 L120 150 L240 210 L360 140 L520 210 L700 160 L860 210 L1040 150 L1280 210 L1280 520 L0 520 Z" opacity="0.85"/></g>
    <g><rect x="640" y="230" width="220" height="190" fill="#4a2f4d"/><path d="M630 230 L750 170 L870 230 Z" fill="#33203a"/>
      <rect x="680" y="280" width="44" height="44" fill="#ffd98a"/><rect x="740" y="280" width="44" height="44" fill="#3a2a1a"/>
      <rect x="700" y="350" width="50" height="70" fill="#2c1c2e"/></g>
    <g><rect x="150" y="260" width="180" height="160" fill="#3d2a4a"/><path d="M140 260 L240 205 L340 260 Z" fill="#2a1c33"/>
      <rect x="185" y="300" width="40" height="40" fill="#3a2a1a"/><rect x="245" y="300" width="40" height="40" fill="#ffd98a"/></g>
    <g><path d="M0 420 Q 320 380 640 420 T 1280 420 L1280 520 L0 520 Z" fill="#241a33"/>
      <ellipse cx="640" cy="470" rx="700" ry="46" fill="#2e2244"/></g>
    <g><rect x="430" y="330" width="150" height="60" rx="8" fill="#5d4026"/><circle cx="450" cy="392" r="14" fill="#2a1c12"/><circle cx="560" cy="392" r="14" fill="#2a1c12"/>
      <rect x="440" y="310" width="130" height="26" rx="6" fill="#7a5230"/></g>
    <g><rect x="950" y="180" width="10" height="200" fill="#1c1426"/><circle cx="955" cy="168" r="26" fill="#3a2a1a" stroke="#c98f2e" stroke-width="3"/>
      <circle cx="955" cy="168" r="12" fill="#ffd98a" opacity="0.9"/></g>
  </svg>`,
  mill: `<svg viewBox="0 0 1280 520" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
    <rect x="0" y="0" width="1280" height="520" fill="#2c1f2e" opacity="0.55"/>
    <g stroke="#1d1424" stroke-width="14"><line x1="0" y1="60" x2="1280" y2="60"/><line x1="180" y1="0" x2="180" y2="520"/><line x1="1100" y1="0" x2="1100" y2="520"/></g>
    <g><circle cx="700" cy="240" r="120" fill="none" stroke="#5d4026" stroke-width="22"/>
      <circle cx="700" cy="240" r="120" fill="none" stroke="#7a5230" stroke-width="6" stroke-dasharray="10 14"/>
      <g stroke="#5d4026" stroke-width="16"><line x1="700" y1="120" x2="700" y2="360"/><line x1="580" y1="240" x2="820" y2="240"/><line x1="615" y1="155" x2="785" y2="325"/><line x1="785" y1="155" x2="615" y2="325"/></g>
      <circle cx="700" cy="240" r="18" fill="#3a2a1a"/></g>
    <g><rect x="880" y="120" width="200" height="300" fill="#4a2f4d"/><rect x="920" y="160" width="120" height="90" fill="#241a33"/>
      <rect x="900" y="330" width="160" height="90" fill="#33203a"/></g>
    <g><rect x="120" y="330" width="90" height="90" rx="6" fill="#6b4423"/><rect x="130" y="300" width="70" height="30" rx="6" fill="#7a5230"/></g>
    <g><rect x="300" y="380" width="220" height="26" fill="#5d4026"/><rect x="320" y="406" width="16" height="70" fill="#4a2f4d"/><rect x="480" y="406" width="16" height="70" fill="#4a2f4d"/></g>
    <g><rect x="0" y="440" width="1280" height="80" fill="#241a2e"/></g>
    <g><circle cx="420" cy="150" r="16" fill="#3a2a1a" stroke="#c98f2e" stroke-width="2"/><circle cx="420" cy="150" r="7" fill="#ffd98a" opacity="0.85"/></g>
  </svg>`,
  shrine: `<svg viewBox="0 0 1280 520" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
    <g fill="#ffe9a8" opacity="0.9"><circle cx="180" cy="60" r="2.5"/><circle cx="420" cy="40" r="2"/><circle cx="760" cy="50" r="2.5"/><circle cx="1080" cy="70" r="2"/><circle cx="960" cy="30" r="1.8"/><circle cx="300" cy="100" r="1.8"/><circle cx="1180" cy="120" r="2.2"/></g>
    <g><path d="M0 260 L140 200 L260 260 L420 190 L600 260 L760 200 L920 260 L1080 190 L1280 260 L1280 520 L0 520 Z" fill="#241a3d" opacity="0.9"/></g>
    <g><rect x="180" y="120" width="56" height="300" fill="#4a3a6a"/><rect x="164" y="100" width="88" height="24" rx="4" fill="#5d4a85"/><rect x="164" y="420" width="88" height="24" rx="4" fill="#5d4a85"/></g>
    <g><rect x="1044" y="120" width="56" height="300" fill="#4a3a6a"/><rect x="1028" y="100" width="88" height="24" rx="4" fill="#5d4a85"/><rect x="1028" y="420" width="88" height="24" rx="4" fill="#5d4a85"/></g>
    <g><path d="M520 420 L560 260 L720 260 L760 420 Z" fill="#3a2a55"/><ellipse cx="640" cy="250" rx="110" ry="26" fill="#2c1f45"/>
      <rect x="600" y="150" width="80" height="110" rx="12" fill="#2a1c33" stroke="#c98f2e" stroke-width="4"/>
      <circle cx="640" cy="205" r="26" fill="#ffd98a" opacity="0.95"/><circle cx="640" cy="205" r="44" fill="#ffcf4d" opacity="0.25"/></g>
    <g><ellipse cx="640" cy="470" rx="520" ry="34" fill="#2e2244"/></g>
  </svg>`,
};

/* Wren, the lantern-keeper — the player character, same figure in every room. */
const CHARACTER_SVG = `<svg viewBox="0 0 190 330" aria-label="Wren, the lantern-keeper">
  <ellipse cx="95" cy="316" rx="62" ry="10" fill="#000" opacity="0.35"/>
  <path d="M95 78 C60 78 46 130 40 200 C37 238 34 280 40 312 L150 312 C156 280 153 238 150 200 C144 130 130 78 95 78 Z" fill="#5d3a8a"/>
  <path d="M95 78 C60 78 46 130 40 200 C37 238 34 280 40 312 L150 312 C156 280 153 238 150 200 C144 130 130 78 95 78 Z" fill="none" stroke="#3a2060" stroke-width="3"/>
  <path d="M78 150 L112 150 L118 250 L72 250 Z" fill="#ffd98a" opacity="0.9"/>
  <circle cx="95" cy="62" r="30" fill="#f2c9a0"/>
  <path d="M65 62 C65 28 125 28 125 62 C125 44 112 34 95 34 C78 34 65 44 65 62 Z" fill="#6b4423"/>
  <path d="M62 70 C58 30 132 30 128 70 L118 52 C112 38 78 38 72 52 Z" fill="#7a4a9a"/>
  <circle cx="84" cy="62" r="3.5" fill="#241a05"/><circle cx="106" cy="62" r="3.5" fill="#241a05"/>
  <path d="M86 76 Q95 82 104 76" stroke="#8a4a2a" stroke-width="2.5" fill="none"/>
  <circle cx="78" cy="72" r="5" fill="#e89a7a" opacity="0.6"/><circle cx="112" cy="72" r="5" fill="#e89a7a" opacity="0.6"/>
  <g><rect x="140" y="180" width="34" height="46" rx="6" fill="#2a1c33" stroke="#c98f2e" stroke-width="3"/>
    <circle cx="157" cy="203" r="11" fill="#ffd98a"/><circle cx="157" cy="203" r="18" fill="#ffcf4d" opacity="0.3"/>
    <path d="M150 180 L164 180 L157 168 Z" fill="#c98f2e"/></g>
  <path d="M142 190 Q128 200 128 214" stroke="#f2c9a0" stroke-width="7" fill="none" stroke-linecap="round"/>
</svg>`;

/* Nib, the moth-spirit — small, violet, always up to something. */
const NIB_SVG = `<svg viewBox="0 0 120 100" aria-label="Nib the moth-spirit">
  <ellipse cx="60" cy="92" rx="26" ry="5" fill="#000" opacity="0.25"/>
  <path d="M60 50 C30 10 6 22 14 48 C20 66 44 64 60 50 Z" fill="#b78ae0" stroke="#6d3fb0" stroke-width="2"/>
  <path d="M60 50 C90 10 114 22 106 48 C100 66 76 64 60 50 Z" fill="#9a6ad0" stroke="#6d3fb0" stroke-width="2"/>
  <circle cx="52" cy="40" r="3" fill="#ffe9a8"/><circle cx="68" cy="40" r="3" fill="#ffe9a8"/>
  <ellipse cx="60" cy="58" rx="14" ry="18" fill="#7a4a9a" stroke="#4a2a6a" stroke-width="2"/>
  <circle cx="55" cy="52" r="2.5" fill="#241a05"/><circle cx="65" cy="52" r="2.5" fill="#241a05"/>
  <path d="M52 44 Q60 38 68 44" stroke="#6d3fb0" stroke-width="2" fill="none"/>
  <path d="M56 64 Q60 68 64 64" stroke="#ffd98a" stroke-width="2" fill="none"/>
</svg>`;

/* Old Marta — a shawled neighbour with a basket of candles. */
const MARTA_SVG = `<svg viewBox="0 0 150 260" aria-label="Old Marta">
  <ellipse cx="75" cy="248" rx="48" ry="8" fill="#000" opacity="0.3"/>
  <path d="M75 70 C48 70 38 120 34 180 C32 210 30 230 34 246 L116 246 C120 230 118 210 116 180 C112 120 102 70 75 70 Z" fill="#8a4a5e"/>
  <circle cx="75" cy="52" r="26" fill="#e8b890"/>
  <path d="M50 52 C50 24 100 24 100 52 L94 40 C88 30 62 30 56 40 Z" fill="#c9b8a0"/>
  <circle cx="66" cy="52" r="3" fill="#241a05"/><circle cx="84" cy="52" r="3" fill="#241a05"/>
  <path d="M68 64 Q75 69 82 64" stroke="#8a4a2a" stroke-width="2" fill="none"/>
  <path d="M40 130 Q20 160 26 190" stroke="#e8b890" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M110 130 Q130 160 124 190" stroke="#e8b890" stroke-width="8" fill="none" stroke-linecap="round"/>
  <rect x="96" y="176" width="52" height="34" rx="6" fill="#7a5230"/><rect x="104" y="164" width="6" height="16" fill="#f2e3c0"/><rect x="116" y="164" width="6" height="16" fill="#f2e3c0"/><rect x="128" y="164" width="6" height="16" fill="#f2e3c0"/>
</svg>`;

/* One hotspot: id, label, glyph, position (% of scene), and the figure drawn under it, if any. */
const SCENES = {
  lane: {
    name: 'Emberwick Lane',
    objective: 'Find the stolen dawn ember — start by talking to Old Marta.',
    hotspots: [
      { id: 'marta', label: 'Old Marta', glyph: '!', x: 76, y: 58, figure: 'marta' },
      { id: 'cart', label: 'Old Cart', glyph: '★', x: 40, y: 68 },
      { id: 'milldoor', label: 'Mill Door', glyph: '◆', x: 57, y: 70 },
      { id: 'lanternpost', label: 'Lane Lantern', glyph: '◆', x: 72, y: 34 },
      { id: 'shrinepath', label: 'Path to the Shrine', glyph: '»', x: 92, y: 78, hiddenUntil: 'hasEmber' },
    ],
  },
  mill: {
    name: 'The Old Mill',
    objective: 'The mill wheel is jammed. Oil it, turn it, and search the loft.',
    hotspots: [
      { id: 'barrel', label: 'Oil Barrel', glyph: '★', x: 14, y: 68 },
      { id: 'workbench', label: 'Workbench', glyph: '★', x: 36, y: 72 },
      { id: 'wheel', label: 'Mill Wheel', glyph: '◆', x: 55, y: 46 },
      { id: 'loft', label: 'Loft Ladder', glyph: '◆', x: 76, y: 48 },
      { id: 'milllantern', label: 'Mill Lantern', glyph: '◆', x: 33, y: 30 },
      { id: 'nib', label: 'Nib the Moth', glyph: '!', x: 84, y: 26, hiddenUntil: 'nibAppears' },
      { id: 'backlane', label: 'Back to the Lane', glyph: '»', x: 7, y: 16 },
    ],
  },
  shrine: {
    name: 'The Lantern Shrine',
    objective: 'Place the ember, pour the oil, strike the flint — wake the dawn.',
    hotspots: [
      { id: 'brazier', label: 'Great Lantern', glyph: '◆', x: 50, y: 46 },
      { id: 'nibgate', label: 'Nib the Moth', glyph: '!', x: 82, y: 30 },
      { id: 'pillar', label: 'Old Pillar', glyph: '?', x: 16, y: 22 },
      { id: 'backmill', label: 'Back to the Mill', glyph: '»', x: 7, y: 16 },
    ],
  },
};
