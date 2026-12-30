const prepStations = {
  board: { src: 'public/gen/appliance-board.png', label: 'Wooden cutting board' },
  oven: { src: 'public/gen/appliance-oven.png', label: 'Countertop mini-oven', hasDoor: true },
  pan: { src: 'public/gen/appliance-stovetop-pan.png', label: 'Stovetop frying pan', hasBurner: true },
  pot: { src: 'public/gen/appliance-stovetop-pot.png', label: 'Stovetop simmering pot', hasBurner: true },
  fridge: { src: 'public/gen/appliance-fridge.png', label: 'Retro mini-fridge', hasDoor: true },
  coaster: { src: null, label: 'Drink counter' }
};

const prepToolIcons = {
  'oven-door': `<svg viewBox="0 0 48 36" aria-hidden="true"><rect x="6" y="5" width="36" height="26" rx="5" fill="#b7d8c2" stroke="#573242" stroke-width="2.5"/><rect x="10" y="13" width="20" height="14" rx="3" fill="#6b4b55" stroke="#573242" stroke-width="2"/><rect x="12" y="8" width="16" height="3.2" rx="1.6" fill="#f39d89" stroke="#573242" stroke-width="1.5"/><circle cx="36" cy="14" r="3" fill="#f39d89" stroke="#573242" stroke-width="1.6"/><circle cx="36" cy="23" r="3" fill="#f39d89" stroke="#573242" stroke-width="1.6"/></svg>`,
  'fridge-door': `<svg viewBox="0 0 48 36" aria-hidden="true"><rect x="12" y="3" width="24" height="30" rx="6" fill="#a8d8ec" stroke="#573242" stroke-width="2.5"/><rect x="15" y="6" width="18" height="24" rx="4" fill="#d9f2fa" stroke="#7fb3cc" stroke-width="1.4"/><rect x="28" y="12" width="3.5" height="11" rx="1.8" fill="#fff5df" stroke="#573242" stroke-width="1.6"/><path d="M8 18h4m-2-2 2 2-2 2" fill="none" stroke="#573242" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'stove-knob': `<svg viewBox="0 0 48 36" aria-hidden="true"><circle cx="20" cy="20" r="11" fill="#f39d89" stroke="#573242" stroke-width="2.5"/><rect x="18" y="11" width="4" height="18" rx="2" fill="#ffd8c6" stroke="#573242" stroke-width="1.6" transform="rotate(32 20 20)"/><path d="M37 26c4 0 6-3 6-6.5 0-3.5-3.2-6.5-4.8-9.5-1.4 2.8-2.2 4.3-2.2 6.2-1.2-1.3-1.6-2.5-1.6-3.7-2 2.2-3.4 4.7-3.4 7.5 0 3.4 2.3 6 6 6Z" fill="#ff9f45" stroke="#573242" stroke-width="2" stroke-linejoin="round"/><path d="M37 25c1.8 0 2.8-1.4 2.8-3 0-1.6-1.4-3-2.4-4.2-1.1 1.4-2.4 2.6-2.4 4.2 0 1.6 1 3 2 3Z" fill="#fff1a6"/></svg>`,
  'batter-pitcher': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M12 10h19l-2 20a4 4 0 0 1-4 3h-9a4 4 0 0 1-4-3l-2-15-4-4Z" fill="#fff4d8" stroke="#573242" stroke-width="2.4" stroke-linejoin="round"/><path d="M31 13h4a4 4 0 0 1 0 10h-5" fill="none" stroke="#573242" stroke-width="2.4" stroke-linecap="round"/><path d="M12.5 18h17l-1.5 11a3 3 0 0 1-3 2.5h-8a3 3 0 0 1-3-2.5Z" fill="#f7cf86"/></svg>`,
  'batter-bowl': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M8 17h32c0 10-7 15-16 15S8 27 8 17Z" fill="#e6c4d8" stroke="#573242" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="24" cy="17" rx="16" ry="5" fill="#fde3a7" stroke="#573242" stroke-width="2.2"/><path d="M30 16 37 5" stroke="#8a5a44" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="29" cy="17" rx="5" ry="2.5" fill="none" stroke="#7d5868" stroke-width="1.8"/></svg>`,
  'bake-tray': `<svg viewBox="0 0 48 36" aria-hidden="true"><rect x="4" y="18" width="40" height="10" rx="4" fill="#9a8294" stroke="#573242" stroke-width="2.3"/><rect x="8" y="16" width="32" height="7" rx="2.5" fill="#fff2d6" stroke="#c8ab91" stroke-width="1.5"/><circle cx="17" cy="16" r="5" fill="#f0b66c" stroke="#573242" stroke-width="2"/><circle cx="31" cy="16" r="5" fill="#f0b66c" stroke="#573242" stroke-width="2"/><path d="M24 4v6m-3-3 3 3 3-3" fill="none" stroke="#d97254" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'piping-bag': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M10 29 29 6l10 10-23 15Z" fill="#ffc4d6" stroke="#573242" stroke-width="2.4" stroke-linejoin="round"/><path d="M8 31l5-2-3-3Z" fill="#fff5df" stroke="#573242" stroke-width="2" stroke-linejoin="round"/><circle cx="24" cy="18" r="2" fill="#ffe175"/><circle cx="30" cy="14" r="1.8" fill="#8ad4f5"/><circle cx="20" cy="23" r="1.8" fill="#a9de87"/></svg>`,
  'knife': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M6 25c8 2 18 0 25-6l-4-8C19 14 11 19 6 25Z" fill="#e6eef2" stroke="#573242" stroke-width="2.4" stroke-linejoin="round"/><path d="M27 11l11-5a3 3 0 0 1 3 5l-10 8Z" fill="#d99763" stroke="#573242" stroke-width="2.4" stroke-linejoin="round"/><circle cx="34" cy="12" r="1.3" fill="#573242"/></svg>`,
  'salt-shaker': `<svg viewBox="0 0 48 36" aria-hidden="true"><rect x="15" y="13" width="18" height="19" rx="5" fill="#fffdf6" stroke="#573242" stroke-width="2.4"/><rect x="17" y="7" width="14" height="6" rx="3" fill="#c7d4dd" stroke="#573242" stroke-width="2.2"/><circle cx="21" cy="22" r="1.4" fill="#c5b4a7"/><circle cx="27" cy="25" r="1.4" fill="#c5b4a7"/><circle cx="24" cy="19" r="1.4" fill="#c5b4a7"/><circle cx="11" cy="10" r="1.6" fill="#fff5cc" stroke="#b59467" stroke-width="1"/><circle cx="38" cy="11" r="1.6" fill="#fff5cc" stroke="#b59467" stroke-width="1"/></svg>`,
  'syrup-pitcher': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M12 10h19l-2 20a4 4 0 0 1-4 3h-9a4 4 0 0 1-4-3l-2-15-4-4Z" fill="#fff2f6" stroke="#573242" stroke-width="2.4" stroke-linejoin="round"/><path d="M31 13h4a4 4 0 0 1 0 10h-5" fill="none" stroke="#573242" stroke-width="2.4" stroke-linecap="round"/><path d="M12.5 18h17l-1.5 11a3 3 0 0 1-3 2.5h-8a3 3 0 0 1-3-2.5Z" fill="#f2749a"/></svg>`,
  'candy-mold': `<svg viewBox="0 0 48 36" aria-hidden="true"><rect x="6" y="10" width="36" height="18" rx="6" fill="#e8c8e2" stroke="#573242" stroke-width="2.4"/><circle cx="16" cy="19" r="4.5" fill="#f06e96" stroke="#573242" stroke-width="1.8"/><ellipse cx="25" cy="19" rx="4.5" ry="3.8" fill="#ffa873" stroke="#573242" stroke-width="1.8"/><circle cx="34" cy="19" r="4.5" fill="#c79cf2" stroke="#573242" stroke-width="1.8"/></svg>`,
  'sparkle-pop': `<svg viewBox="0 0 48 36" aria-hidden="true"><circle cx="17" cy="22" r="6" fill="#f06e96" stroke="#573242" stroke-width="2.2"/><ellipse cx="26" cy="18" rx="6" ry="5" fill="#ffa873" stroke="#573242" stroke-width="2.2"/><circle cx="33" cy="24" r="5.5" fill="#c79cf2" stroke="#573242" stroke-width="2.2"/><path d="M14 7l1.5 3.5L19 12l-3.5 1.5L14 17l-1.5-3.5L9 12l3.5-1.5Z" fill="#ffd95c"/></svg>`,
  'skewer': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M8 29 36 8M14 31 40 12" stroke="#c8925c" stroke-width="3.6" stroke-linecap="round"/><path d="M8 29 36 8M14 31 40 12" stroke="#573242" stroke-width="1.2" stroke-linecap="round"/></svg>`,
  'corn-dog-raw': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M8 30 18 22" stroke="#c8925c" stroke-width="3.5" stroke-linecap="round"/><rect x="16" y="10" width="22" height="12" rx="6" fill="#f5ca7a" stroke="#573242" stroke-width="2.4" transform="rotate(-32 27 16)"/></svg>`,
  'chip-slices': `<svg viewBox="0 0 48 36" aria-hidden="true"><ellipse cx="18" cy="21" rx="9" ry="6" fill="#ffe29c" stroke="#573242" stroke-width="2.2" transform="rotate(-14 18 21)"/><ellipse cx="27" cy="16" rx="9" ry="6" fill="#f7ca74" stroke="#573242" stroke-width="2.2" transform="rotate(10 27 16)"/><ellipse cx="31" cy="24" rx="8.5" ry="5.5" fill="#ffe7ad" stroke="#573242" stroke-width="2.2" transform="rotate(-8 31 24)"/></svg>`,
  'noodles': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M8 14c4-4 8 4 12 0s8 4 12 0 8 4 8 0M8 21c4-4 8 4 12 0s8 4 12 0 8 4 8 0M10 28c4-4 8 4 12 0s8 4 12 0" fill="none" stroke="#f2be5c" stroke-width="4.2" stroke-linecap="round"/><path d="M8 14c4-4 8 4 12 0s8 4 12 0 8 4 8 0M8 21c4-4 8 4 12 0s8 4 12 0 8 4 8 0" fill="none" stroke="#573242" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  'broth': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M8 20h20c0 7-4.5 11-10 11S8 27 8 20Z" fill="#d9523b" stroke="#573242" stroke-width="2.4"/><path d="M26 20 39 7" stroke="#855a67" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="18" cy="20" rx="10" ry="3.2" fill="#f57a49" stroke="#573242" stroke-width="2"/></svg>`,
  'chili': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M12 26c6 5 18 2 24-9 1-2-1-5-4-4-7 2-12 7-20 9-2 .6-2 2.8 0 4Z" fill="#e5453b" stroke="#573242" stroke-width="2.4" stroke-linejoin="round"/><path d="M34 13c1-3 3-5 6-5" fill="none" stroke="#5d944c" stroke-width="2.8" stroke-linecap="round"/><circle cx="15" cy="13" r="4" fill="#89bd5e" stroke="#573242" stroke-width="2"/><circle cx="15" cy="13" r="1.4" fill="#eef7d4"/></svg>`,
  'rice-scoop': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M30 22 41 29" stroke="#c8925c" stroke-width="4" stroke-linecap="round"/><ellipse cx="21" cy="18" rx="13" ry="10" fill="#fffdf6" stroke="#573242" stroke-width="2.4"/><circle cx="17" cy="16" r="1.6" fill="#e8dcc5"/><circle cx="23" cy="14" r="1.6" fill="#e8dcc5"/><circle cx="25" cy="20" r="1.6" fill="#e8dcc5"/><circle cx="19" cy="22" r="1.6" fill="#e8dcc5"/></svg>`,
  'salmon-slice': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M8 22c2-9 11-14 21-13 8 .8 12 5 11 11-1 6-8 9-18 9-9 0-15-2-14-7Z" fill="#f7856d" stroke="#573242" stroke-width="2.4"/><path d="M16 14c3 4 4 8 3 13M24 11c3 4 4 10 3 16M32 13c2 4 3 8 2 13" fill="none" stroke="#ffd8c9" stroke-width="2" stroke-linecap="round"/></svg>`,
  'cucumber-nori': `<svg viewBox="0 0 48 36" aria-hidden="true"><rect x="7" y="9" width="24" height="20" rx="3" fill="#2d4c43" stroke="#573242" stroke-width="2.4"/><circle cx="32" cy="20" r="9" fill="#77b357" stroke="#573242" stroke-width="2.4"/><circle cx="32" cy="20" r="5.5" fill="#d9f0ba"/><circle cx="32" cy="20" r="1.6" fill="#77b357"/></svg>`,
  'brush': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M18 19 37 7" stroke="#d49e66" stroke-width="4.5" stroke-linecap="round"/><path d="M18 19 37 7" stroke="#573242" stroke-width="1.4" stroke-linecap="round"/><path d="M9 28c2-6 5-10 9-10l4 5c-2 4-6 7-13 5Z" fill="#f2cf8d" stroke="#573242" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
  'nugget-cutter': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M24 5l4.8 9.2 10.2 1.7-7.2 7.2 1.6 10.2L24 28.5l-9.4 4.8 1.6-10.2L9 15.9l10.2-1.7Z" fill="#f7cf86" stroke="#573242" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
  'breadcrumbs': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M8 18h32c0 9-7 14-16 14S8 27 8 18Z" fill="#f4d8b3" stroke="#573242" stroke-width="2.4"/><path d="M11 18c3-7 23-7 26 0Z" fill="#f0b863" stroke="#573242" stroke-width="2"/><circle cx="19" cy="14" r="1.5" fill="#b87630"/><circle cx="25" cy="12" r="1.5" fill="#b87630"/><circle cx="29" cy="15" r="1.5" fill="#b87630"/></svg>`,
  'nugget-raw': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M19 8l3.2 6.2 6.8 1.1-4.8 4.8 1.1 6.8L19 23.8l-6.3 3.1 1.1-6.8L9 15.3l6.8-1.1Z" fill="#f4c26b" stroke="#573242" stroke-width="2.2" stroke-linejoin="round"/><path d="M33 12l2.6 5 5.4.9-3.8 3.8.9 5.4-5.1-2.5-5.1 2.5.9-5.4-3.8-3.8 5.4-.9Z" fill="#e6a64c" stroke="#573242" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
  'tempura-raw': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M10 25c4-9 14-15 24-13 4 1 6 5 3 8-5 4-11 2-17 6-4 2-8 2-10-1Z" fill="#fa9e87" stroke="#573242" stroke-width="2.4" stroke-linejoin="round"/><path d="M35 12l7-4-2 8Z" fill="#e8584a" stroke="#573242" stroke-width="2" stroke-linejoin="round"/></svg>`,
  'tempura-dipped': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M9 26c4-10 15-16 25-14 4 1 6 5 3 9-6 5-12 3-18 6-4 2-8 2-10-1Z" fill="#f7d586" stroke="#573242" stroke-width="2.4" stroke-linejoin="round"/><path d="M35 12l7-4-2 8Z" fill="#e8584a" stroke="#573242" stroke-width="2" stroke-linejoin="round"/></svg>`,
  'bread': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M11 13c0-5 5-7 13-7s13 2 13 7v16a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3Z" fill="#fff7e3" stroke="#b57a49" stroke-width="3" stroke-linejoin="round"/><path d="M11 13c0-5 5-7 13-7s13 2 13 7v16a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3Z" fill="none" stroke="#573242" stroke-width="1.3"/></svg>`,
  'egg-bowl': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M9 18h30c0 9-6.5 14-15 14S9 27 9 18Z" fill="#dcebf2" stroke="#573242" stroke-width="2.4"/><path d="M12 18c3-8 21-8 24 0Z" fill="#f7cf63" stroke="#573242" stroke-width="2"/><circle cx="20" cy="14" r="2.2" fill="#fff9e6"/><circle cx="28" cy="15" r="2.2" fill="#fff9e6"/></svg>`,
  'cucumber-cheese': `<svg viewBox="0 0 48 36" aria-hidden="true"><ellipse cx="24" cy="24" rx="15" ry="7" fill="#fffdf6" stroke="#573242" stroke-width="2.2"/><circle cx="17" cy="17" r="7" fill="#77b357" stroke="#573242" stroke-width="2.2"/><circle cx="17" cy="17" r="4" fill="#d9f0ba"/><circle cx="30" cy="16" r="7" fill="#77b357" stroke="#573242" stroke-width="2.2"/><circle cx="30" cy="16" r="4" fill="#d9f0ba"/></svg>`,
  'seal-peel': `<svg viewBox="0 0 48 36" aria-hidden="true"><rect x="13" y="13" width="22" height="14" rx="5" fill="#8ce3d4" stroke="#573242" stroke-width="2.4"/><path d="M24 13c2-5 8-7 13-5-2 4-5 6-10 7" fill="#c7f7ee" stroke="#573242" stroke-width="2" stroke-linejoin="round"/></svg>`,
  'marble-plunger': `<svg viewBox="0 0 48 36" aria-hidden="true"><rect x="14" y="6" width="20" height="7" rx="3" fill="#8ad8ec" stroke="#573242" stroke-width="2.2"/><rect x="21" y="13" width="6" height="9" fill="#8ad8ec" stroke="#573242" stroke-width="2"/><circle cx="24" cy="27" r="5" fill="#d9f8ff" stroke="#573242" stroke-width="2.2"/><circle cx="22.5" cy="25.5" r="1.4" fill="#fff"/></svg>`,
  'fizz-bubbles': `<svg viewBox="0 0 48 36" aria-hidden="true"><circle cx="16" cy="24" r="6" fill="#bfeff8" stroke="#573242" stroke-width="2.2"/><circle cx="28" cy="15" r="7.5" fill="#d9f8ff" stroke="#573242" stroke-width="2.2"/><circle cx="34" cy="26" r="4.5" fill="#a8e6f5" stroke="#573242" stroke-width="2"/><circle cx="26" cy="13" r="1.8" fill="#fff"/></svg>`,
  'rice-cakes': `<svg viewBox="0 0 48 36" aria-hidden="true"><rect x="8" y="12" width="18" height="8" rx="4" fill="#fff8e8" stroke="#573242" stroke-width="2.3" transform="rotate(-18 17 16)"/><rect x="19" y="17" width="18" height="8" rx="4" fill="#fff2d4" stroke="#573242" stroke-width="2.3" transform="rotate(14 28 21)"/><rect x="13" y="23" width="16" height="7" rx="3.5" fill="#fffaf0" stroke="#573242" stroke-width="2.2"/></svg>`,
  'chili-sauce': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M9 19h21c0 8-4.8 12-10.5 12S9 27 9 19Z" fill="#cf3832" stroke="#573242" stroke-width="2.4"/><path d="M27 19 40 7" stroke="#c8925c" stroke-width="3.6" stroke-linecap="round"/><ellipse cx="19.5" cy="19" rx="10.5" ry="3.4" fill="#ef5b4a" stroke="#573242" stroke-width="2"/></svg>`,
  'tuna-cubes': `<svg viewBox="0 0 48 36" aria-hidden="true"><rect x="10" y="15" width="12" height="12" rx="3" fill="#d94e5a" stroke="#573242" stroke-width="2.2" transform="rotate(-10 16 21)"/><rect x="21" y="9" width="12" height="12" rx="3" fill="#e86470" stroke="#573242" stroke-width="2.2" transform="rotate(8 27 15)"/><rect x="26" y="18" width="12" height="12" rx="3" fill="#cf424f" stroke="#573242" stroke-width="2.2" transform="rotate(-6 32 24)"/></svg>`,
  'salmon-cubes': `<svg viewBox="0 0 48 36" aria-hidden="true"><rect x="10" y="15" width="12" height="12" rx="3" fill="#f58369" stroke="#573242" stroke-width="2.2" transform="rotate(-10 16 21)"/><rect x="21" y="9" width="12" height="12" rx="3" fill="#fa987f" stroke="#573242" stroke-width="2.2" transform="rotate(8 27 15)"/><rect x="26" y="18" width="12" height="12" rx="3" fill="#ed755c" stroke="#573242" stroke-width="2.2" transform="rotate(-6 32 24)"/></svg>`,
  'poke-toppings': `<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M9 24c3-10 13-14 21-10-4 8-12 13-21 10Z" fill="#9ccf69" stroke="#573242" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="31" cy="22" rx="5.5" ry="4" fill="#82ba59" stroke="#573242" stroke-width="2"/><ellipse cx="35" cy="14" rx="5" ry="3.5" fill="#93c963" stroke="#573242" stroke-width="2"/><circle cx="22" cy="25" r="1.4" fill="#fff5d4"/><circle cx="26" cy="27" r="1.4" fill="#573242"/></svg>`
};

function renderPrepToolIcon(name, fallbackText) {
  return prepToolIcons[name] || `<span>${fallbackText || '✦'}</span>`;
}

function renderPourOverlay(vessel = 'pitcher') {
  const vesselMarkup = vessel === 'ladle'
    ? `<g class="pour-vessel-art">
        <path d="M58 26 88 8" stroke="#573242" stroke-width="8" stroke-linecap="round"/>
        <path d="M58 26 88 8" stroke="#d99a62" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M27 25c2 14 14 20 26 16 7-2 11-7 11-15Z" fill="#fff3de" stroke="#573242" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M29 26c6 4 21 5 33 1-2-4-9-7-17-7-8 0-14 2-16 6Z" fill="var(--fx-color, #fae0a0)" stroke="#573242" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M35 33c4 3 10 4 16 3" fill="none" stroke="#fffdf7" stroke-width="2" stroke-linecap="round" opacity=".8"/>
      </g>`
    : `<g class="pour-vessel-art">
        <path d="M62 19h7a7 7 0 0 1 0 14h-9" fill="none" stroke="#573242" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M62 19h7a7 7 0 0 1 0 14h-9" fill="none" stroke="#fff3de" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M28 24 38 11h24l-2 23a7 7 0 0 1-7 6H41a7 7 0 0 1-7-6l-2-8Z" fill="#fff6e6" stroke="#573242" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M31 24c6 2 22 2 29-1l-1 10a5 5 0 0 1-5 4H42a5 5 0 0 1-5-4l-2-7Z" fill="var(--fx-color, #fae0a0)"/>
        <path d="M40 16c-1 6-1 12 0 17" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>
      </g>`;
  return `<svg class="pour-svg" viewBox="0 0 96 108" aria-hidden="true">
    <g class="pour-stream-group">
      <path class="pour-ribbon-body" d="M29 27c-4 15-6 36-4 58 0 3 9 3 9 0 0-22 1-42-1-58Z" fill="var(--fx-color, #fae0a0)" stroke="#573242" stroke-width="2.6" stroke-linejoin="round"/>
      <path class="pour-ribbon-shine" d="M28 33c-2 14-3 31-2 46" fill="none" stroke="#fffdf7" stroke-width="2.2" stroke-linecap="round" opacity=".82"/>
    </g>
    <g class="pour-splash-group">
      <ellipse cx="29" cy="87" rx="14" ry="5" fill="var(--fx-color, #fae0a0)" stroke="#573242" stroke-width="2.2"/>
      <ellipse cx="27" cy="86" rx="6" ry="2" fill="#fffdf7" opacity=".75"/>
      <circle cx="13" cy="79" r="3.4" fill="var(--fx-color, #fae0a0)" stroke="#573242" stroke-width="2"/>
      <circle cx="45" cy="80" r="3" fill="var(--fx-color, #fae0a0)" stroke="#573242" stroke-width="2"/>
      <circle cx="21" cy="73" r="2.2" fill="#fffdf7" stroke="#573242" stroke-width="1.6"/>
    </g>
    ${vesselMarkup}
  </svg>`;
}

function renderBurnerFlames() {
  return `<svg class="burner-svg" viewBox="0 0 180 76" aria-hidden="true">
    <path class="burner-glow-arc" d="M18 32c18 28 126 28 144 0" fill="none" stroke="#ffae42" stroke-width="14" stroke-linecap="round" opacity=".28"/>
    <g class="flame-tongue flame-a" style="transform-origin: 24px 44px">
      <path d="M15 44c-5-11 0-24 8-30 2 7 6 10 9 7 4 9 3 21-4 26-5 3-10 2-13-3Z" fill="#ff7d30" stroke="#573242" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M19 43c-2-7 0-14 5-19 2 5 5 8 5 13 0 5-3 7-6 7-2 0-3-.4-4-1Z" fill="#ffe169"/>
      <path d="M21 44c-1-4 1-8 3-10 2 3 3 6 2 9-1 2-4 2-5 1Z" fill="#7be0ff"/>
    </g>
    <g class="flame-tongue flame-b" style="transform-origin: 48px 56px">
      <path d="M36 55c-4-13 2-27 11-34 2 8 6 12 10 8 4 10 3 24-5 29-6 3-13 2-16-3Z" fill="#ff7d30" stroke="#573242" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M41 54c-2-8 1-16 6-21 2 6 5 9 5 15 0 5-3 7-7 7-2 0-3-.4-4-1Z" fill="#ffe169"/>
      <path d="M44 55c-1-4 1-8 4-10 2 3 3 7 2 10-2 2-5 2-6 0Z" fill="#7be0ff"/>
    </g>
    <g class="flame-tongue flame-a" style="transform-origin: 74px 63px">
      <path d="M61 62c-4-13 2-28 12-36 3 9 7 12 11 8 4 11 3 25-6 30-6 4-14 3-17-2Z" fill="#ff7d30" stroke="#573242" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M66 61c-2-8 2-17 7-22 3 6 6 9 6 15 0 5-4 8-8 8-2 0-4-.4-5-1Z" fill="#ffe169"/>
      <path d="M70 62c-1-4 1-9 4-11 2 3 3 7 2 10-2 2-5 2-6 1Z" fill="#7be0ff"/>
    </g>
    <g class="flame-tongue flame-b" style="transform-origin: 96px 65px">
      <path d="M83 63c-4-14 3-29 13-37 3 9 8 12 12 8 4 12 2 26-7 31-7 4-15 3-18-2Z" fill="#ff7d30" stroke="#573242" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M89 62c-2-9 2-17 8-23 3 6 6 10 5 16 0 5-4 8-8 8-2 0-4-.4-5-1Z" fill="#ffe169"/>
      <path d="M92 63c-1-4 1-9 4-11 2 4 3 7 2 10-2 2-5 2-6 1Z" fill="#7be0ff"/>
    </g>
    <g class="flame-tongue flame-a" style="transform-origin: 124px 60px">
      <path d="M111 59c-4-12 2-27 12-34 2 8 6 11 10 7 4 11 3 24-5 29-6 4-14 3-17-2Z" fill="#ff7d30" stroke="#573242" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M117 58c-2-8 1-16 7-21 2 6 5 9 5 15 0 5-3 7-7 7-2 0-4-.4-5-1Z" fill="#ffe169"/>
      <path d="M120 59c-1-4 1-8 4-10 2 3 3 7 2 10-2 2-5 2-6 0Z" fill="#7be0ff"/>
    </g>
    <g class="flame-tongue flame-b" style="transform-origin: 152px 46px">
      <path d="M141 47c-4-11 1-24 10-30 2 7 6 10 9 7 4 9 3 21-4 26-5 3-12 2-15-3Z" fill="#ff7d30" stroke="#573242" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M146 46c-2-7 1-14 6-19 2 5 4 8 4 13 0 5-3 7-6 7-2 0-3-.4-4-1Z" fill="#ffe169"/>
      <path d="M149 47c-1-4 1-8 3-10 2 3 3 6 2 9-1 2-4 2-5 1Z" fill="#7be0ff"/>
    </g>
    <circle class="flame-spark" cx="38" cy="14" r="3" fill="#ffe87c" stroke="#573242" stroke-width="1.6"/>
    <circle class="flame-spark flame-spark-2" cx="136" cy="16" r="2.8" fill="#ff9f45" stroke="#573242" stroke-width="1.6"/>
  </svg>`;
}

function renderIgniteBurst() {
  return `<svg class="ignite-svg" viewBox="0 0 180 84" aria-hidden="true">
    <path d="M16 42 36 28 32 10 56 26 78 6 92 26 116 8 124 28 152 16 146 36 168 44 144 54 152 72 122 60 100 76 84 58 58 74 52 56 24 66 34 48Z" fill="#ff9c3d" stroke="#573242" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M36 42 54 32 56 18 74 32 92 18 104 34 126 24 124 40 144 46 124 54 126 64 104 54 90 66 78 52 56 62 56 48Z" fill="#ffe77a"/>
    <ellipse cx="90" cy="46" rx="34" ry="12" fill="#8ce4ff" opacity=".88"/>
  </svg>`;
}

function prepSoundPath(recipeId, audioGroup, cue) {
  if (cue.startsWith('@')) return `public/sfx/prep/${cue.slice(1)}.wav`;
  return `public/sfx/prep/${audioGroup || recipeId}-${cue}.wav`;
}
