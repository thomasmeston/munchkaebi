const scene = document.querySelector('#scene');
const kitchenPage = document.querySelector('#kitchen-page');
const titleMenuButton = document.querySelector('#return-title');
const chooser = document.querySelector('#chooser');
const monsterGrid = document.querySelector('#monster-grid');
const rosterProgress = document.querySelector('#roster-progress');
const replayWinParty = document.querySelector('#replay-win-party');
const winCelebration = document.querySelector('#win-celebration');
const winConfetti = document.querySelector('#win-confetti');
const winStage = document.querySelector('#win-stage');
const winSubtitle = document.querySelector('#win-subtitle');
const closeWinCelebration = document.querySelector('#close-win-celebration');
const starterIds = Object.keys(starterCravings);
const unlockNotice = document.querySelector('#unlock-notice');
const journal = document.querySelector('#monster-journal');
const journalRoster = document.querySelector('#journal-roster');
const journalProgress = document.querySelector('#journal-progress');
const journalPortrait = document.querySelector('#journal-portrait');
const journalName = document.querySelector('#journal-monster-name');
const journalTasted = document.querySelector('#journal-tasted');
const journalGroups = [...journal.querySelectorAll('[data-taste-group]')];

for (const [id, guest] of Object.entries(folkloreGuests)) {
  const card = Object.assign(document.createElement('button'), { className: 'monster-card guest-card', type: 'button', disabled: true });
  card.dataset.choose = id;
  card.style.setProperty('--guest-tint', guest.palette);
  const portrait = Object.assign(document.createElement('img'), { src: `public/gen/${id}.png`, alt: '', draggable: false, loading: 'lazy' });
  const name = Object.assign(document.createElement('strong'), { textContent: guest.name });
  const hint = Object.assign(document.createElement('span'), { textContent: `“${guest.craving}”` });
  hint.className = 'guest-hint';
  const lock = Object.assign(document.createElement('span'), { textContent: 'Locked', className: 'guest-lock' });
  const badge = Object.assign(document.createElement('span'), { textContent: '★ Solved', className: 'master-badge', hidden: true });
  card.append(portrait, name, hint, lock, badge);
  monsterGrid.append(card);
}

const monsterChoices = [...chooser.querySelectorAll('[data-choose]')];
const unlockableChoices = [...monsterGrid.querySelectorAll('.guest-card')];
const monster = document.querySelector('#monster');
const tickle = document.querySelector('#tickle');
const monsterThought = document.querySelector('#monster-thought');
const monsterThoughtText = document.querySelector('#monster-thought-text');
const monsterSprite = document.querySelector('#monster-sprite');
const sipCupSprite = document.querySelector('#sip-cup-sprite');
const title = document.querySelector('#title');
const monsterNameKo = document.querySelector('#monster-name-ko');
const craving = document.querySelector('#craving');
const recipeMenu = document.querySelector('#recipe-menu');
const recipeVariants = document.querySelector('#recipe-variants');
const menuDrawer = document.querySelector('#menu-drawer');
const menuDrawerBook = document.querySelector('#menu-drawer-book');
const menuBookPanel = document.querySelector('#menu-book-panel');
const menuDrawerToggle = document.querySelector('#menu-drawer-toggle');
const journalDrawerToggle = document.querySelector('#journal-drawer-toggle');
const menuDrawerClose = document.querySelector('#menu-drawer-close');
const journalDrawerClose = document.querySelector('#journal-drawer-close');
const menuDrawerBackdrop = document.querySelector('#menu-drawer-backdrop');
const fullscreenToggle = document.querySelector('#fullscreen-toggle');
const coarsePointer = matchMedia('(pointer: coarse)');
const forcedTabletMode = new URLSearchParams(location.search).get('tablet') === '1';
const recipeGroups = new Map();

function syncTabletMode() {
  const isTablet = forcedTabletMode || coarsePointer.matches;
  document.documentElement.classList.toggle('tablet-mode', isTablet);
  if (fullscreenToggle) {
    fullscreenToggle.hidden = !(document.fullscreenEnabled && (isTablet || innerWidth <= 1280));
  }
}

function pulseHaptic(pattern) {
  if (!muted && typeof navigator.vibrate === 'function') {
    try { navigator.vibrate(pattern); } catch {}
  }
}

syncTabletMode();
coarsePointer.addEventListener?.('change', syncTabletMode);
window.addEventListener('resize', syncTabletMode);

if (fullscreenToggle) {
  const updateFullscreenButton = () => {
    const active = Boolean(document.fullscreenElement);
    fullscreenToggle.setAttribute('aria-pressed', String(active));
    fullscreenToggle.textContent = active ? 'Exit full' : 'Fullscreen';
  };
  fullscreenToggle.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    else document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {});
  });
  document.addEventListener('fullscreenchange', updateFullscreenButton);
  updateFullscreenButton();
}
const extraRecipes = Object.fromEntries(Object.entries(extraSnackRecipes).map(([id, snack]) => [id, createSnackRecipe(id, snack)]));
const recipeButtons = [...recipeMenu.querySelectorAll('[data-recipe-choice]'), ...recipeVariants.querySelectorAll('[data-recipe-choice]')];
const bobaPrep = document.querySelector('#boba-prep');
const drinkStation = document.querySelector('#drink-station');
const bobaTools = [...bobaPrep.querySelectorAll('[data-boba-step]')];
const bobaServing = document.querySelector('#boba-serving');
const bobaTeaStream = bobaPrep.querySelector('.tea-stream');
bobaTeaStream.style.setProperty('--fx-color', '#d89d6b');
bobaTeaStream.innerHTML = renderPourOverlay('pitcher');
const cookiePrep = document.querySelector('#cookie-prep');
const cookieStation = document.querySelector('#cookie-station');
const cookieTray = document.querySelector('#cookie-tray');
const cookieOven = document.querySelector('#cookie-oven');
const cookieOvenDoor = document.querySelector('#cookie-oven-door');
const dough = [...cookiePrep.querySelectorAll('[data-dough]')];
const cookieChips = document.querySelector('#cookie-chips');
const openCookieOven = document.querySelector('#open-cookie-oven');
const bakeCookies = document.querySelector('#bake-cookies');
document.querySelector('#open-cookie-oven-icon').innerHTML = renderPrepToolIcon('oven-door');
document.querySelector('#bake-cookies-icon').innerHTML = '<img class="tool-sprite" src="public/gen/prep/cookie-dough-chips.png" alt="" draggable="false">';
const cookies = [...scene.querySelectorAll('[data-cookie]')];
const changeMonster = document.querySelector('#change-monster');
const biteCue = document.querySelector('#crunch');
const mouth = document.querySelector('#mouth');
const prep = document.querySelector('#prep');
const mat = document.querySelector('#mat');
const ingredients = document.querySelector('#ingredients');
const ingredientButtons = [...ingredients.querySelectorAll('button')];
const fillings = [...mat.querySelectorAll('[data-filling]')];
const roll = document.querySelector('#roll');
const cutGuides = [...mat.querySelectorAll('[data-cut]')];
const plate = document.querySelector('#plate');
const slices = [...scene.querySelectorAll('[data-slice]')];
const instruction = document.querySelector('#instruction');
const refill = document.querySelector('#refill');
const sound = document.querySelector('#sound');
const soundLabel = document.querySelector('#sound-label');
const backgroundMusic = document.querySelector('#background-music');
backgroundMusic.volume = 0.22;
let effectsLevel = 1;
const musicTracks = [
  { src: 'public/music/bouncy-korean-pop.mp3', bpm: 107, beatOffset: 0.22 },
  { src: 'public/music/snack-party.mp3', bpm: 144, beatOffset: 0.27 }
];
let musicTrackIndex = 0;
const giggleAudio = new Audio('public/gen/tickle-giggle.wav');
giggleAudio.preload = 'auto';
giggleAudio.volume = 0.66;
const unlockAudio = new Audio('public/sfx/monster-unlock.wav');
unlockAudio.preload = 'auto';
unlockAudio.volume = 0.72;
const recipeAudio = {
  kimbap: new Audio('public/gen/kimbap-crunch-v2.wav'),
  boba: new Audio('public/gen/boba-sip.wav'),
  cookies: new Audio('public/gen/cookie-bite.wav'),
  ...Object.fromEntries(Object.entries(extraSnackRecipes).map(([id, snack]) => [id, new Audio(`public/gen/${snack.audioGroup || id}-bite.wav`)]))
};
const readyAudio = new Set();
const prepSoundNames = {
  kimbap: ['fill', 'roll', 'slice'],
  boba: ['pearls', 'pour', 'straw'],
  cookies: ['press', 'chips', 'bake'],
  ...Object.fromEntries(Object.entries(extraSnackRecipes).map(([id, snack]) => [id, snack.steps.map((step) => step.sound)]))
};
const prepSounds = new Map();
const readyPrepAudio = new Set();
let activePrepSound;

const monsters = {
  dokkaebi: {
    name: 'Dokkaebi',
    nameKo: '도깨비',
    alt: 'A little orange dokkaebi with yellow horns and a lavender bib',
    craving: 'Something crunchy!',
    ...starterMasterCravings.dokkaebi,
    biteCue: 'Crunch!',
    chewDuration: 610,
    volume: 0.72,
    reaction: 'happy',
    recipeLevels: { kimbap: 'love', boba: 'indifferent', cookies: 'love' },
    kimbapNote: 'Loved the crunchy kimbap',
    kimbapReaction: 'Dokkaebi loves that crunch!',
    bobaNote: 'Thought the boba was okay',
    bobaReaction: 'Dokkaebi likes the sip, but is still craving a crunch.',
    bobaPose: 'thoughtful',
    cookiesNote: 'Loved the crisp cookie edge',
    cookiesReaction: 'Dokkaebi takes a big bite and hops for the crisp edge!',
    cookiesPose: 'happy'
  },
  imugi: {
    name: 'Imugi',
    nameKo: '이무기',
    alt: 'A cuddly mint and lilac imugi curled into a soft coil',
    craving: 'Something chewy…',
    ...starterMasterCravings.imugi,
    biteCue: 'Nibble!',
    chewDuration: 420,
    volume: 0.48,
    reaction: 'thoughtful',
    recipeLevels: { kimbap: 'indifferent', boba: 'love', cookies: 'like' },
    kimbapNote: 'Thought the kimbap was okay',
    kimbapReaction: 'Imugi takes a polite nibble. Still craving something chewy.',
    bobaNote: 'Loved the chewy boba pearls',
    bobaReaction: 'Imugi lights up for the chewy pearls. A new favorite!',
    bobaPose: 'happy',
    cookiesNote: 'Liked the chewy cookie center',
    cookiesReaction: 'Imugi savors the chewy middle and rocks its tail.',
    cookiesPose: 'sway'
  },
  ...folkloreGuests
};
const instructions = {
  choose: 'Pick a monster to cook for.',
  fill: 'Drag each filling onto the rice. You can also click a filling.',
  roll: 'Drag the handle upward to roll the kimbap.',
  slice: 'Swipe down each guide to cut three pieces.',
  pearls: 'Drag the scoop to the cup to drop in the pearls.',
  pour: 'Drag the pitcher to the cup to pour the milk tea.',
  straw: 'Drag the straw to the cup and pop it in.',
  press: 'Press each dough ball flat on the tray.',
  chips: 'Drag the chocolate chips onto the tray to sprinkle both cookies.',
  'open-oven': 'Open the little pastel oven door to get ready to bake.',
  bake: 'Drag the cookie tray into the open oven to bake golden.'
};
const recipes = {
  kimbap: { start: 'fill', ready: 'feed', servings: slices, refill: 'Make another roll', panel: prep },
  boba: { start: 'pearls', ready: 'serve', servings: [bobaServing], refill: 'Make another boba', panel: bobaPrep },
  cookies: { start: 'press', ready: 'share', servings: cookies, refill: 'Bake another batch', panel: cookiePrep },
  ...extraRecipes
};
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let selectedMonster = 'dokkaebi';
let selectedRecipe = null;
const recipeProgress = Object.fromEntries(Object.entries(recipes).map(([id, recipe]) => [id, recipe.start]));
let activeDrag = null;
let muted = false;
let busy = false;
let musicPlaying = false;
let idleTimer;
let blinkTimer;
let reopenEyesTimer;
const idleWait = 3200;
const tasters = Object.fromEntries(Object.keys(recipes).map((id) => [id, new Set()]));
const masterSolvedKey = 'monster-mukbang:master-solved';
const winCelebratedKey = 'monster-mukbang:win-celebrated';
const masterSolved = new Set();
let winCelebrated = false;
let winCelebrationTimer;
let winGiggleTimers = [];
let winPartyBuilt = false;
const snackNames = { kimbap: 'Cucumber kimbap', boba: 'Boba milk tea', cookies: 'Chocolate chip cookies' };
let journalGuest = selectedMonster;

function createSnackRecipe(id, snack) {
  const imagePath = `public/gen/${id}.png`;
  const image = () => Object.assign(document.createElement('img'), { src: imagePath, alt: '', draggable: false, loading: 'lazy' });
  if (!recipeGroups.has(snack.group)) {
    const card = Object.assign(document.createElement('button'), { className: 'snack-card', type: 'button' });
    card.dataset.recipeChoice = id;
    if (snack.group) card.dataset.familyCard = snack.group;
    card.setAttribute('aria-pressed', 'false');
    const thumb = Object.assign(document.createElement('span'), { className: 'menu-item-thumb' });
    thumb.append(image());
    const caption = Object.assign(document.createElement('span'), { className: 'menu-item-copy' });
    caption.append(Object.assign(document.createElement('strong'), { textContent: snack.groupName || snack.name }),
      Object.assign(document.createElement('small'), { textContent: snack.traits }));
    card.append(thumb, caption);
    recipeMenu.append(card);
    if (snack.group) {
      const options = Object.assign(document.createElement('div'), { className: 'variant-options', hidden: true });
      options.setAttribute('aria-label', `${snack.groupName} types`);
      recipeVariants.append(options);
      recipeGroups.set(snack.group, { options, initial: id, selected: id, card });
    }
  }
  if (snack.group) {
    const option = Object.assign(document.createElement('button'), { className: 'refill recipe-variant', type: 'button', textContent: snack.variantLabel });
    option.dataset.recipeChoice = id;
    const groupEntry = recipeGroups.get(snack.group);
    groupEntry.options.append(option);
    if (groupEntry.options.children.length > 1) {
      groupEntry.card.dataset.multiVariant = 'true';
    }
  }

  const panel = document.querySelector('#snack-prep-template').content.firstElementChild.cloneNode(true);
  panel.dataset.snack = id;
  if (snack.style) panel.dataset.foodStyle = snack.style;
  if (snack.shape) panel.dataset.foodShape = snack.shape;
  if (snack.color) panel.style.setProperty('--ingredient-tint', snack.color);
  panel.setAttribute('aria-label', `${snack.name} worktop`);
  const sprites = [...panel.querySelectorAll('.prep-sprite')];
  sprites.forEach((sprite, idx) => {
    sprite.src = imagePath;
    if (snack.drink && idx > 0) sprite.hidden = true;
  });
  scene.insertBefore(panel, scene.querySelector('#plate'));
  const stageName = (index) => `snack-${index}`;
  const ready = 'snack-feed';
  const stages = snack.steps.map((step, index) => ({ ...step, stage: stageName(index) }));

  const servings = (snack.drink ? [1] : [1, 2]).map((number) => {
    const item = Object.assign(document.createElement('button'), { className: snack.drink ? 'food soda-serving' : 'food extra-serving', type: 'button', hidden: true });
    item.dataset.snackPiece = number;
    item.setAttribute('aria-label', snack.group ? `Serve ${snack.name}, serving ${number}` : `Serve ${snack.servingName} ${number}`);
    item.append(image());
    scene.append(item);
    return item;
  });
  return {
    snack, panel, stages, servings, start: stages[0].stage, ready, refill: snack.refill,
    station: panel.querySelector('.snack-station'),
    applianceStage: panel.querySelector('.appliance-stage'),
    applianceArt: panel.querySelector('.appliance-art'),
    stageImgs: [...panel.querySelectorAll('.prep-stage-img')],
    pourFx: panel.querySelector('.fx-pour'),
    burnerFx: panel.querySelector('.fx-burner'),
    igniteFx: panel.querySelector('.fx-ignite'),
    hotspot: panel.querySelector('.appliance-hotspot'),
    tool: panel.querySelector('.snack-tool')
  };
}

for (const [recipe, guests] of Object.entries(tasters)) {
  try {
    const saved = JSON.parse(localStorage.getItem(`monster-mukbang:${recipe}-tasters`) || '[]');
    if (Array.isArray(saved)) {
      for (const id of Object.keys(monsters)) {
        if (saved.includes(id)) guests.add(id);
      }
    }
  } catch {
    // Some browsers restrict storage for local files. Notes still work for this visit.
  }
}

try {
  const savedSolved = JSON.parse(localStorage.getItem(masterSolvedKey) || '[]');
  if (Array.isArray(savedSolved)) {
    for (const id of Object.keys(monsters)) {
      if (savedSolved.includes(id)) masterSolved.add(id);
    }
  }
  winCelebrated = localStorage.getItem(winCelebratedKey) === '1';
} catch {
  // Master craving progress still works in memory when storage is restricted.
}

function recipeName(recipe) {
  return recipes[recipe].snack?.name || snackNames[recipe];
}

function tastingReaction(id, recipe) {
  const guest = monsters[id];
  const snackTaste = recipes[recipe].snack?.tastes[id];
  if (snackTaste) return snackTaste;
  if (!Object.hasOwn(folkloreGuests, id)) {
    return {
      level: guest.recipeLevels[recipe],
      note: guest[`${recipe}Note`],
      reaction: guest[`${recipe}Reaction`],
      pose: guest[`${recipe}Pose`] || guest.reaction
    };
  }

  const snack = `the ${recipeName(recipe).toLowerCase()}`;
  if (guest.favorites.includes(recipe)) {
    return { level: 'love', note: `Loved ${snack}`, reaction: guest.favoriteLine, pose: guest.favoriteMove };
  }
  if (guest.likes.includes(recipe)) {
    return { level: 'like', note: `Liked ${snack}`, reaction: `${guest.name} gives a little nod and takes another taste.`, pose: 'sway' };
  }
  return { level: 'indifferent', note: `Was okay with ${snack}`, reaction: `${guest.name} takes a polite taste. The craving is still there.`, pose: 'thoughtful' };
}

function starterSatisfied(id) {
  return starterCravings[id]?.some((recipe) => tasters[recipe].has(id)) || false;
}

function allMonstersUnlocked() {
  return unlockableChoices.every((card) => !card.disabled);
}

function syncCravingPill() {
  const guest = monsters[selectedMonster];
  if (!guest) return;
  if (allMonstersUnlocked()) {
    const solved = masterSolved.has(selectedMonster);
    craving.textContent = solved
      ? `★ Mystery Craving Solved: “${guest.masterCraving}”`
      : `✦ Mystery Craving: “${guest.masterCraving}”`;
    craving.dataset.master = solved ? 'solved' : 'active';
  } else {
    craving.textContent = `Craving: “${guest.craving}”`;
    delete craving.dataset.master;
  }
}

function updateRosterProgress() {
  const satisfied = starterIds.filter(starterSatisfied).length;
  let canUnlock = satisfied === starterIds.length;
  let lastGuest = null;
  for (const card of unlockableChoices) {
    const id = card.dataset.choose;
    card.disabled = !canUnlock;
    card.querySelector('.guest-lock').hidden = canUnlock;
    if (canUnlock) {
      lastGuest = folkloreGuests[id];
      canUnlock = Object.entries(tasters).some(([recipe, guests]) => guests.has(id) && tastingReaction(id, recipe).level === 'love');
    }
  }

  const allUnlocked = allMonstersUnlocked();
  chooser.dataset.masterMode = String(allUnlocked);
  if (replayWinParty) replayWinParty.hidden = !allUnlocked;

  for (const card of monsterChoices) {
    const id = card.dataset.choose;
    const guest = monsters[id];
    const hint = card.querySelector('.guest-hint');
    if (hint) hint.textContent = `“${allUnlocked ? guest.masterCraving : guest.craving}”`;
    const solved = allUnlocked && masterSolved.has(id);
    card.classList.toggle('master-solved', solved);
    const badge = card.querySelector('.master-badge');
    if (badge) badge.hidden = !solved;
  }

  const next = unlockableChoices.find((card) => card.disabled);
  if (!next) {
    rosterProgress.textContent = masterSolved.size >= monsterChoices.length
      ? `All ${monsterChoices.length} monsters unlocked & all Master Cravings deduced! Grand Snack Master!`
      : `All ${monsterChoices.length} monsters unlocked! Master Cravings: ${masterSolved.size} of ${monsterChoices.length} deduced from the Journal.`;
  } else if (lastGuest) {
    rosterProgress.textContent = `Serve ${lastGuest.name} a favorite to unlock ${monsters[next.dataset.choose].name}.`;
  } else {
    rosterProgress.textContent = `${satisfied} of ${starterIds.length} starter cravings satisfied. Match both to unlock ${monsters[next.dataset.choose].name}.`;
  }
  syncCravingPill();
}

function recordTasting(id, recipe) {
  const wasSatisfied = starterSatisfied(id);
  const wasAllUnlocked = allMonstersUnlocked();
  const lockedBefore = unlockableChoices.filter((card) => card.disabled);
  tasters[recipe].add(id);
  updateRosterProgress();
  if (isJournalOpen()) refreshJournal();
  const newGuests = lockedBefore.filter((card) => !card.disabled);
  const nowAllUnlocked = allMonstersUnlocked();
  let masterStatus = 'normal';

  if (newGuests.length) {
    const names = newGuests.map((card) => monsters[card.dataset.choose].name);
    unlockNotice.textContent = `${names.join(', ')} unlocked!`;
    unlockNotice.hidden = false;
    unlockNotice.classList.remove('popping');
    void unlockNotice.offsetWidth;
    unlockNotice.classList.add('popping');
    playUnlockSound();
    pulseHaptic([18, 45, 28, 45, 40]);
  } else if (!wasSatisfied && starterSatisfied(id)) {
    unlockNotice.textContent = `${monsters[id].name}’s craving is satisfied. One starter to go!`;
    unlockNotice.hidden = false;
    unlockNotice.classList.remove('popping');
    void unlockNotice.offsetWidth;
    unlockNotice.classList.add('popping');
  }

  if (nowAllUnlocked && !winCelebrated) {
    winCelebrated = true;
    try { localStorage.setItem(winCelebratedKey, '1'); } catch {}
    clearTimeout(winCelebrationTimer);
    winCelebrationTimer = setTimeout(() => {
      if (!kitchenPage.hidden && allMonstersUnlocked()) openWinCelebration(true);
    }, reducedMotion.matches ? 250 : 1150);
  } else if (wasAllUnlocked) {
    if (recipe === monsters[id].masterTarget) {
      if (!masterSolved.has(id)) {
        masterSolved.add(id);
        try { localStorage.setItem(masterSolvedKey, JSON.stringify([...masterSolved])); } catch {}
        updateRosterProgress();
        if (isJournalOpen()) refreshJournal();
        unlockNotice.textContent = `★ ${monsters[id].name}’s Mystery Craving solved! (${masterSolved.size}/${monsterChoices.length})`;
        unlockNotice.hidden = false;
        unlockNotice.classList.remove('popping');
        void unlockNotice.offsetWidth;
        unlockNotice.classList.add('popping');
        playUnlockSound();
        pulseHaptic([18, 45, 28, 45, 40]);
        masterStatus = 'newly-solved';
      } else {
        masterStatus = 'already-solved';
      }
    } else if (!masterSolved.has(id)) {
      masterStatus = 'unsolved';
    }
  }

  try {
    localStorage.setItem(`monster-mukbang:${recipe}-tasters`, JSON.stringify([...tasters[recipe]]));
  } catch {
    // The visit can continue with the notes in memory.
  }
  return { masterStatus };
}

updateRosterProgress();

const journalButtons = Object.entries(monsters).map(([id, guest]) => {
  const button = Object.assign(document.createElement('button'), { className: 'journal-monster', type: 'button' });
  button.dataset.journalMonster = id;
  const portrait = Object.assign(document.createElement('img'), {
    src: `public/gen/${id}.png`, alt: '', draggable: false, loading: 'lazy'
  });
  const name = Object.assign(document.createElement('strong'), { textContent: guest.name });
  const status = document.createElement('small');
  button.append(portrait, name, status);
  button.addEventListener('click', () => {
    if (button.disabled) return;
    journalGuest = id;
    refreshJournal();
  });
  journalRoster.append(button);
  return { id, button, status };
});

function refreshJournal() {
  const unlocked = new Set(monsterChoices.filter((choice) => !choice.disabled).map((choice) => choice.dataset.choose));
  journalProgress.textContent = `${unlocked.size} of ${monsterChoices.length} monsters unlocked`;
  for (const { id, button, status } of journalButtons) {
    button.disabled = !unlocked.has(id);
    button.setAttribute('aria-pressed', String(id === journalGuest));
    status.textContent = button.disabled ? 'Locked' : 'Unlocked';
  }

  const guest = monsters[journalGuest];
  journalPortrait.src = `public/gen/${journalGuest}.png`;
  journalName.textContent = guest.name;
  const preferences = { love: [], like: [], indifferent: [], untried: [] };
  for (const [recipe, guests] of Object.entries(tasters)) {
    const level = guests.has(journalGuest) ? tastingReaction(journalGuest, recipe).level : 'untried';
    preferences[level].push(recipe);
  }
  const total = Object.keys(tasters).length;
  const solvedTag = allMonstersUnlocked()
    ? (masterSolved.has(journalGuest) ? ' · ★ Mystery Craving solved' : ' · ✦ Mystery Craving unsolved')
    : '';
  journalTasted.textContent = `Tried ${total - preferences.untried.length} of ${total} snacks${solvedTag}`;

  for (const list of journalGroups) {
    const group = list.dataset.tasteGroup;
    const snacks = preferences[group];
    list.replaceChildren();
    for (const recipe of snacks) {
      const item = Object.assign(document.createElement('li'), { className: 'journal-snack' });
      if (group !== 'untried') item.title = tastingReaction(journalGuest, recipe).note;
      const asset = recipe === 'cookies' ? 'chocolate-chip-cookie' : recipe;
      const image = Object.assign(document.createElement('img'), { src: `public/gen/${asset}.png`, alt: '', draggable: false });
      item.append(image, Object.assign(document.createElement('span'), { textContent: recipeName(recipe) }));
      list.append(item);
    }
    if (!snacks.length) {
      const empty = Object.assign(document.createElement('li'), {
        className: 'journal-snack', textContent: group === 'untried' ? 'All snacks tried' : 'None yet'
      });
      empty.dataset.empty = '';
      list.append(empty);
    }
  }
}

function isDrawerOpen() {
  return menuDrawer.dataset.open === 'true';
}

function isJournalOpen() {
  return isDrawerOpen() && menuDrawer.dataset.panel === 'journal';
}

function positionMonsterThought() {
  if (monsterThought.hidden || monster.hidden) return;
  const sceneW = scene.clientWidth;
  const sceneH = scene.clientHeight;
  const mW = monster.offsetWidth;
  const mH = monster.offsetHeight;
  if (!sceneW || !sceneH || !mW || !mH) return;

  const mLeft = monster.offsetLeft - mW / 2;
  const mTop = monster.offsetTop;
  const anchorX = mLeft + mW * 0.26;
  const anchorY = mTop + mH * 0.30;

  const bubbleW = monsterThought.offsetWidth;
  const bubbleH = monsterThought.offsetHeight;
  const minTop = !craving.hidden ? (craving.offsetTop + craving.offsetHeight + 8) : 12;
  const maxLeft = Math.max(10, sceneW - bubbleW - 10);
  const maxTop = Math.max(minTop, sceneH - bubbleH - 30);

  const left = Math.max(10, Math.min(maxLeft, anchorX - bubbleW + 12));
  const top = Math.max(minTop, Math.min(maxTop, anchorY - bubbleH - 22));
  monsterThought.style.left = `${Math.round(left)}px`;
  monsterThought.style.top = `${Math.round(top)}px`;
}

function showMonsterThought(text, tone = 'like') {
  monsterThoughtText.textContent = text;
  monsterThought.dataset.tone = tone;
  monsterThought.hidden = false;
  positionMonsterThought();
  monsterThought.classList.remove('popping');
  void monsterThought.offsetWidth;
  monsterThought.classList.add('popping');
}

function hideMonsterThought() {
  monsterThought.hidden = true;
  monsterThought.classList.remove('popping');
  delete monsterThought.dataset.tone;
}

window.addEventListener('resize', positionMonsterThought);
if (typeof ResizeObserver === 'function') {
  new ResizeObserver(positionMonsterThought).observe(scene);
}

function applyDrawerPanel(panel) {
  const target = panel === 'journal' ? 'journal' : 'menu';
  menuDrawer.dataset.panel = target;
  menuBookPanel.hidden = target !== 'menu';
  journal.hidden = target !== 'journal';
  if (target === 'journal') {
    const selectedChoice = monsterChoices.find((choice) => choice.dataset.choose === selectedMonster);
    if (selectedChoice && !selectedChoice.disabled) journalGuest = selectedMonster;
    refreshJournal();
  }
}

function setMenuDrawerOpen(open, panel) {
  const requestedPanel = panel || menuDrawer.dataset.panel || 'menu';
  const canOpen = Boolean(open) && !menuDrawer.hidden && !(requestedPanel === 'menu' && menuDrawerToggle.hidden);
  const prevOpen = isDrawerOpen();
  const prevPanel = menuDrawer.dataset.panel;
  menuDrawer.classList.remove('dragging-drawer');
  menuDrawer.style.removeProperty('transform');
  if (canOpen) applyDrawerPanel(requestedPanel);
  menuDrawer.dataset.open = String(canOpen);
  const activePanel = menuDrawer.dataset.panel;
  const menuOpen = canOpen && activePanel === 'menu';
  const journalOpenNow = canOpen && activePanel === 'journal';
  menuDrawerToggle.setAttribute('aria-expanded', String(menuOpen));
  menuDrawerToggle.setAttribute('aria-label', menuOpen ? 'Close snack menu' : 'Open snack menu');
  journalDrawerToggle.setAttribute('aria-expanded', String(journalOpenNow));
  journalDrawerToggle.setAttribute('aria-label', journalOpenNow ? 'Close monster journal' : 'Open monster journal');
  menuDrawerBook.inert = !canOpen;
  menuDrawerBackdrop.hidden = !canOpen;
  if (prevOpen !== canOpen || (canOpen && prevPanel !== activePanel)) pulseHaptic(10);
  restartIdleDance();
}

function bindDrawerTab(tab, panelName) {
  let tabDrag = null;
  let suppressTabClick = false;

  tab.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || !event.isPrimary || activeDrag || busy || tab.hidden) return;
    const width = menuDrawer.offsetWidth || 340;
    const samePanelOpen = isDrawerOpen() && menuDrawer.dataset.panel === panelName;
    tabDrag = { id: event.pointerId, x: event.clientX, y: event.clientY, width, samePanelOpen, moved: false };
    suppressTabClick = false;
    tab.setPointerCapture(event.pointerId);
  });

  tab.addEventListener('pointermove', (event) => {
    if (!tabDrag || tabDrag.id !== event.pointerId) return;
    const dx = event.clientX - tabDrag.x;
    const dy = event.clientY - tabDrag.y;
    if (!tabDrag.moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
      tabDrag.moved = true;
      suppressTabClick = true;
      if (!tabDrag.samePanelOpen) applyDrawerPanel(panelName);
      menuDrawer.classList.add('dragging-drawer');
    }
    if (!tabDrag.moved) return;
    const base = tabDrag.samePanelOpen ? 0 : tabDrag.width;
    const nextX = Math.max(0, Math.min(tabDrag.width, base + dx));
    menuDrawer.style.transform = `translateX(${nextX}px)`;
  });

  function endTabDrag(event) {
    if (!tabDrag || tabDrag.id !== event.pointerId) return;
    const drag = tabDrag;
    tabDrag = null;
    if (tab.hasPointerCapture?.(event.pointerId)) tab.releasePointerCapture(event.pointerId);
    if (!drag.moved) return;
    const dx = event.clientX - drag.x;
    const shouldOpen = drag.samePanelOpen ? dx < 46 : dx < -42;
    setMenuDrawerOpen(shouldOpen, panelName);
  }

  tab.addEventListener('pointerup', endTabDrag);
  tab.addEventListener('pointercancel', endTabDrag);
  tab.addEventListener('click', () => {
    if (suppressTabClick) { suppressTabClick = false; return; }
    if (activeDrag || busy || tab.hidden) return;
    const samePanelOpen = isDrawerOpen() && menuDrawer.dataset.panel === panelName;
    setMenuDrawerOpen(!samePanelOpen, panelName);
  });
}

bindDrawerTab(menuDrawerToggle, 'menu');
bindDrawerTab(journalDrawerToggle, 'journal');

// Swipe right anywhere on the open ringed paper book to smoothly close it (without blocking vertical scroll)
(() => {
  let bookSwipe = null;
  menuDrawerBook.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || !event.isPrimary || !isDrawerOpen()) return;
    bookSwipe = { id: event.pointerId, x: event.clientX, y: event.clientY, locked: null, width: menuDrawer.offsetWidth || 340 };
  });
  menuDrawerBook.addEventListener('pointermove', (event) => {
    if (!bookSwipe || bookSwipe.id !== event.pointerId) return;
    const dx = event.clientX - bookSwipe.x;
    const dy = event.clientY - bookSwipe.y;
    if (!bookSwipe.locked && Math.hypot(dx, dy) > 12) {
      bookSwipe.locked = dx > 0 && Math.abs(dx) > Math.abs(dy) * 1.35 ? 'h' : 'v';
      if (bookSwipe.locked === 'h') menuDrawer.classList.add('dragging-drawer');
    }
    if (bookSwipe.locked === 'h') {
      menuDrawer.style.transform = `translateX(${Math.max(0, Math.min(bookSwipe.width, dx))}px)`;
    }
  });
  function endBookSwipe(event) {
    if (!bookSwipe || bookSwipe.id !== event.pointerId) return;
    const swipe = bookSwipe;
    bookSwipe = null;
    if (swipe.locked !== 'h') return;
    const dx = event.clientX - swipe.x;
    setMenuDrawerOpen(dx < 58);
  }
  menuDrawerBook.addEventListener('pointerup', endBookSwipe);
  menuDrawerBook.addEventListener('pointercancel', endBookSwipe);
})();

menuDrawerClose.addEventListener('click', () => {
  setMenuDrawerOpen(false);
  menuDrawerToggle.focus({ preventScroll: true });
});

journalDrawerClose.addEventListener('click', () => {
  setMenuDrawerOpen(false);
  journalDrawerToggle.focus({ preventScroll: true });
});

menuDrawerBackdrop.addEventListener('click', () => setMenuDrawerOpen(false));

function buildWinCelebration() {
  if (winPartyBuilt || !winStage || !winConfetti) return;
  winPartyBuilt = true;

  const confettiColors = ['#ff8aa8', '#ffd25a', '#87d8c9', '#b89ef0', '#ffab73', '#84c9f5'];
  for (let i = 0; i < 30; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.setProperty('--x', `${(i * 37 + 7) % 96 + 2}%`);
    piece.style.setProperty('--delay', `${-((i * 0.29) % 3.4).toFixed(2)}s`);
    piece.style.setProperty('--dur', `${(2.6 + (i % 5) * 0.42).toFixed(2)}s`);
    piece.style.setProperty('--color', confettiColors[i % confettiColors.length]);
    winConfetti.append(piece);
  }

  const allIds = Object.keys(monsters);
  const partySnacks = [
    'kimbap', 'boba', 'chocolate-chip-cookie', 'cupcake', 'chips', 'candy', 'corn-dog',
    'spicy-ramen', 'salmon-nigiri', 'cucumber-maki', 'star-nuggets', 'dino-nuggets',
    'shrimp-tempura', 'sweet-potato-tempura', 'egg-sandwich', 'cucumber-sandwich',
    'ramune', 'spicy-tteokbokki', 'tuna-poke', 'salmon-poke'
  ];
  const cues = ['Crunch!', 'Yum!', 'Nom!', 'Slurp!', 'Sip!', 'Crack!', '★', '♥'];
  const rowSizes = [9, 8, 8];
  let cursor = 0;

  rowSizes.forEach((count, rowIndex) => {
    const row = document.createElement('div');
    row.className = `win-row win-row-${rowIndex}`;
    const slice = allIds.slice(cursor, cursor + count);
    cursor += count;
    slice.forEach((id, idx) => {
      const dancer = document.createElement('div');
      dancer.className = 'win-dancer';
      const delay = (((rowIndex * 5 + idx) * 0.14) % 1.2).toFixed(2);
      dancer.style.setProperty('--party-delay', `${delay}s`);
      const mImg = Object.assign(document.createElement('img'), {
        className: 'win-monster-img',
        src: `public/gen/${id}.png`,
        alt: '',
        draggable: false
      });
      const snackId = partySnacks[(rowIndex * 8 + idx) % partySnacks.length];
      const sImg = Object.assign(document.createElement('img'), {
        className: 'win-snack-img',
        src: `public/gen/${snackId}.png`,
        alt: '',
        draggable: false
      });
      dancer.append(mImg, sImg);
      if ((rowIndex + idx) % 2 === 0) {
        const cue = Object.assign(document.createElement('span'), {
          className: 'win-munch-cue',
          textContent: cues[(rowIndex * 7 + idx) % cues.length]
        });
        dancer.append(cue);
      }
      row.append(dancer);
    });
    winStage.append(row);
  });
}

function clearWinGiggles() {
  winGiggleTimers.forEach((timer) => clearTimeout(timer));
  winGiggleTimers = [];
}

function openWinCelebration(firstTime = false) {
  if (!winCelebration) return;
  buildWinCelebration();
  setMenuDrawerOpen(false);
  winCelebration.hidden = false;
  winSubtitle.textContent = firstTime
    ? 'Master Cravings unlocked! Every monster now has a tricky mystery craving — use your Monster Journal to deduce their favorite snack.'
    : `Master Cravings progress: ${masterSolved.size} of ${monsterChoices.length} mystery cravings deduced from the Monster Journal.`;
  closeWinCelebration.textContent = firstTime ? 'Start Master Cravings!' : 'Back to Kitchen';
  startMusic();
  playUnlockSound();
  pulseHaptic([20, 45, 30, 45, 45, 60, 50]);
  clearWinGiggles();
  if (!muted && !giggleAudio.error && giggleAudio.readyState >= 2) {
    [420, 960].forEach((ms, idx) => {
      winGiggleTimers.push(setTimeout(() => {
        if (muted || winCelebration.hidden) return;
        giggleAudio.currentTime = 0;
        giggleAudio.volume = 0.56 * effectsLevel;
        giggleAudio.playbackRate = idx === 0 ? 1.08 : 0.96;
        giggleAudio.play().catch(() => {});
      }, ms));
    });
  }
  closeWinCelebration.focus({ preventScroll: true });
}

function closeWinCelebrationView() {
  if (!winCelebration || winCelebration.hidden) return;
  clearWinGiggles();
  winCelebration.hidden = true;
  if (scene.dataset.stage === 'choose') {
    replayWinParty?.focus({ preventScroll: true });
  } else {
    changeMonster.focus({ preventScroll: true });
  }
}

closeWinCelebration?.addEventListener('click', closeWinCelebrationView);
replayWinParty?.addEventListener('click', () => {
  if (activeDrag || busy) return;
  openWinCelebration(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && winCelebration && !winCelebration.hidden) {
    event.preventDefault();
    closeWinCelebrationView();
    return;
  }
  if (event.key === 'Escape' && isDrawerOpen()) {
    event.preventDefault();
    const returnTab = menuDrawer.dataset.panel === 'journal' ? journalDrawerToggle : menuDrawerToggle;
    setMenuDrawerOpen(false);
    if (!returnTab.hidden) returnTab.focus({ preventScroll: true });
  }
});

function updateSoundControl() {
  const musicReady = !backgroundMusic.error && backgroundMusic.readyState >= 2;
  const giggleReady = !monster.hidden && !giggleAudio.error && giggleAudio.readyState >= 2;
  const unlockReady = !unlockAudio.error && unlockAudio.readyState >= 2;
  sound.disabled = !musicReady && !readyAudio.has(selectedRecipe) && !readyPrepAudio.has(selectedRecipe) && !giggleReady && !unlockReady;
  sound.setAttribute('aria-pressed', String(!sound.disabled && !muted));
  soundLabel.textContent = sound.disabled ? 'Sound unavailable' : muted ? 'Sound off' : 'Sound on';
}

function preloadPrepSounds(recipe) {
  if (prepSounds.has(recipe)) return;
  const effects = new Map(prepSoundNames[recipe].map((cue) => {
    const audio = new Audio(prepSoundPath(recipe, extraSnackRecipes[recipe]?.audioGroup, cue));
    audio.preload = 'auto';
    audio.addEventListener('canplay', () => {
      readyPrepAudio.add(recipe);
      updateSoundControl();
    });
    return [cue, audio];
  }));
  prepSounds.set(recipe, effects);
}

function stopPrepSound() {
  activePrepSound?.pause();
  activePrepSound = undefined;
}

function playPrepSound(cue) {
  if (muted) return;
  const audio = prepSounds.get(selectedRecipe)?.get(cue);
  if (!audio || audio.error) return;
  stopPrepSound();
  activePrepSound = audio;
  audio.currentTime = 0;
  audio.volume = 0.72 * effectsLevel;
  audio.play().catch(() => {});
}

function playUnlockSound() {
  if (muted || unlockAudio.error) return;
  unlockAudio.currentTime = 0;
  unlockAudio.volume = 0.72 * effectsLevel;
  unlockAudio.play().catch(() => {});
}

backgroundMusic.addEventListener('canplay', updateSoundControl);
backgroundMusic.addEventListener('error', updateSoundControl);
giggleAudio.addEventListener('canplay', updateSoundControl);
giggleAudio.addEventListener('error', updateSoundControl);
unlockAudio.addEventListener('canplay', updateSoundControl);
unlockAudio.addEventListener('error', updateSoundControl);

function startMusic() {
  if (!muted && backgroundMusic.paused && !backgroundMusic.error) {
    backgroundMusic.play().catch(() => {
      // If playback is blocked or interrupted, the next click can try again.
    });
  }
}

document.addEventListener('click', startMusic);
document.addEventListener('pointerdown', startMusic);

function updateDancePhase() {
  const { bpm, beatOffset } = musicTracks[musicTrackIndex];
  const dancePeriod = 120 / bpm;
  const phase = (backgroundMusic.currentTime - beatOffset + dancePeriod) % dancePeriod;
  monster.style.setProperty('--dance-period', `${dancePeriod}s`);
  monster.style.setProperty('--dance-delay', `${-phase}s`);
}

function restartIdleDance() {
  clearTimeout(idleTimer);
  delete scene.dataset.dancing;
  if (!musicPlaying || !backgroundMusic.volume || muted || kitchenPage.hidden || monster.hidden || busy || activeDrag || document.hidden || isDrawerOpen() || reducedMotion.matches) return;

  idleTimer = setTimeout(() => {
    scene.dataset.pose = 'idle';
    updateDancePhase();
    scene.dataset.dancing = 'true';
  }, idleWait);
}

backgroundMusic.addEventListener('playing', () => {
  musicPlaying = true;
  restartIdleDance();
});
for (const event of ['pause', 'waiting', 'ended', 'error']) {
  backgroundMusic.addEventListener(event, () => {
    musicPlaying = false;
    restartIdleDance();
  });
}
backgroundMusic.addEventListener('seeked', updateDancePhase);
backgroundMusic.addEventListener('ended', () => {
  musicTrackIndex = (musicTrackIndex + 1) % musicTracks.length;
  backgroundMusic.src = musicTracks[musicTrackIndex].src;
  startMusic();
});
backgroundMusic.src = musicTracks[musicTrackIndex].src;
document.addEventListener('pointerdown', restartIdleDance);
reducedMotion.addEventListener('change', restartIdleDance);

function queueBlink() {
  blinkTimer = setTimeout(() => {
    if (!busy && !activeDrag && !isDrawerOpen()) {
      monster.classList.add('blinking');
      reopenEyesTimer = setTimeout(() => monster.classList.remove('blinking'), 215);
    }
    queueBlink();
  }, 2300 + Math.random() * 2500);
}

function refreshBlinking() {
  clearTimeout(blinkTimer);
  clearTimeout(reopenEyesTimer);
  monster.classList.remove('blinking');
  if (!kitchenPage.hidden && !monster.hidden && !document.hidden) queueBlink();
}

document.addEventListener('visibilitychange', () => {
  restartIdleDance();
  refreshBlinking();
});

for (const [recipe, audio] of Object.entries(recipeAudio)) {
  audio.preload = 'auto';
  audio.addEventListener('canplay', () => {
    readyAudio.add(recipe);
    updateSoundControl();
  });
  audio.addEventListener('error', () => {
    readyAudio.delete(recipe);
    updateSoundControl();
  });
}

function showStage(stage) {
  scene.dataset.stage = stage;
  scene.dataset.recipe = selectedRecipe || 'none';
  unlockNotice.hidden = true;
  const choosing = stage === 'choose';
  const greeting = stage === 'greet';
  const recipe = selectedRecipe ? recipes[selectedRecipe] : null;
  const serving = Boolean(recipe && stage === recipe.ready);
  if (!choosing && !greeting && recipe) {
    recipeProgress[selectedRecipe] = stage;
    if (!serving) preloadPrepSounds(selectedRecipe);
  }
  chooser.hidden = !choosing;
  menuDrawerToggle.hidden = choosing;
  hideMonsterThought();
  if (choosing && menuDrawer.dataset.panel === 'menu') setMenuDrawerOpen(false);
  const family = recipe?.snack?.group;
  const hasVariants = Boolean(family && recipeGroups.get(family).options.children.length > 1);
  recipeVariants.hidden = choosing || !hasVariants;
  for (const [id, group] of recipeGroups) group.options.hidden = id !== family;
  for (const entry of Object.values(recipes)) {
    entry.panel.hidden = choosing || greeting || serving || entry !== recipe;
    entry.servings.forEach((piece) => piece.classList.toggle('on-plate', serving && entry === recipe));
  }
  monsterNameKo.hidden = choosing;
  craving.hidden = choosing;
  changeMonster.hidden = choosing;
  title.textContent = choosing ? 'Pick a monster' : monsters[selectedMonster].name;

  ingredients.hidden = stage !== 'fill';
  roll.hidden = stage !== 'roll';
  cutGuides.forEach((guide) => { guide.hidden = stage !== 'slice'; });
  bobaTools.forEach((tool) => { tool.hidden = tool.dataset.bobaStep !== stage; });
  cookieChips.hidden = stage !== 'chips';
  openCookieOven.hidden = stage !== 'open-oven';
  bakeCookies.hidden = stage !== 'bake';
  const cookieInOven = selectedRecipe === 'cookies' && (stage === 'open-oven' || stage === 'bake');
  cookieTray.hidden = cookieInOven;
  cookieOven.hidden = !cookieInOven;
  cookieOven.dataset.applianceState = stage === 'bake' ? 'open' : 'closed';
  cookieOvenDoor.hidden = stage !== 'open-oven';
  recipeButtons.forEach((button) => {
    const selected = Boolean(selectedRecipe) && (button.dataset.familyCard ? button.dataset.familyCard === family : button.dataset.recipeChoice === selectedRecipe);
    button.setAttribute('aria-pressed', String(selected));
  });
  monster.hidden = !(serving || greeting);
  plate.hidden = !serving;
  refill.hidden = !serving || !recipe || recipe.servings.some((piece) => !piece.hidden);
  if (recipe) refill.textContent = recipe.refill;
  const prepStep = recipe?.stages?.find((entry) => entry.stage === stage);
  if (prepStep) {
    const stepIndex = recipe.stages.indexOf(prepStep);
    const stationKey = prepStep.station || 'board';
    const stationInfo = prepStations[stationKey] || prepStations.board;
    recipe.panel.dataset.progress = stepIndex;
    recipe.panel.dataset.station = stationKey;
    recipe.applianceStage.dataset.station = stationKey;
    if (prepStep.applianceState) recipe.applianceStage.dataset.applianceState = prepStep.applianceState;
    else delete recipe.applianceStage.dataset.applianceState;
    if (prepStep.fx) recipe.applianceStage.dataset.fx = prepStep.fx;
    else delete recipe.applianceStage.dataset.fx;
    if (prepStep.fxColor) recipe.applianceStage.style.setProperty('--fx-color', prepStep.fxColor);
    else recipe.applianceStage.style.removeProperty('--fx-color');
    if (prepStep.fx === 'pour') recipe.pourFx.innerHTML = renderPourOverlay(prepStep.pourVessel || 'pitcher');
    else recipe.pourFx.innerHTML = '';
    if (stationInfo.hasBurner) {
      if (!recipe.burnerFx.firstElementChild) recipe.burnerFx.innerHTML = renderBurnerFlames();
      if (!recipe.igniteFx.firstElementChild) recipe.igniteFx.innerHTML = renderIgniteBurst();
    }
    recipe.panel.dataset.reveal = String(Boolean(prepStep.revealSprite));
    if (stationInfo.src) {
      recipe.applianceArt.src = stationInfo.src;
      recipe.applianceArt.hidden = false;
    } else {
      recipe.applianceArt.hidden = true;
    }
    const directTap = (stationInfo.hasDoor && prepStep.applianceState === 'closed')
      || (stationInfo.hasBurner && prepStep.applianceState === 'off');
    recipe.hotspot.hidden = !directTap;
    if (directTap) {
      recipe.hotspot.setAttribute('aria-label', prepStep.action);
      recipe.hotspot.title = prepStep.action;
    }
    const single = prepStep.stageCount === 1;
    recipe.panel.dataset.stageSingle = String(single);
    recipe.stageImgs.forEach((img, idx) => {
      const show = Boolean(prepStep.stageArt) && (!single || idx === 0);
      img.hidden = !show;
      if (show) img.src = prepStep.stageArt;
    });
    const iconBox = recipe.tool.querySelector('.snack-tool-icon');
    if (prepStep.toolImg) {
      iconBox.innerHTML = `<img class="tool-sprite" src="${prepStep.toolImg}" alt="" draggable="false">`;
    } else {
      iconBox.innerHTML = renderPrepToolIcon(prepStep.toolArt, prepStep.icon);
    }
    recipe.tool.querySelector('.snack-tool-label').textContent = prepStep.action;
    recipe.tool.dataset.gesture = prepStep.gesture;
  }
  instruction.textContent = greeting
    ? `Open the Menu book to pick a snack for ${monsters[selectedMonster].name}!`
    : serving ? feedingInstruction() : prepStep?.instruction || instructions[stage];
  updateSoundControl();
  restartIdleDance();
  refreshBlinking();
}

function feedingInstruction() {
  const name = monsters[selectedMonster].name;
  const recipe = recipes[selectedRecipe];
  if (recipe.servings.every((piece) => piece.hidden)) return 'The serving is finished. Make another or choose a recipe.';
  if (recipe.snack?.drink) return `Drag the ${recipe.snack.servingName} to ${name}’s mouth for a sip.`;
  if (recipe.snack?.group) return `Drag a serving of ${recipe.snack.name.toLowerCase()} to ${name}’s mouth.`;
  if (recipe.snack) return `Drag a ${recipe.snack.servingName} to ${name}’s mouth.`;
  if (selectedRecipe === 'cookies') return `Drag a warm cookie to ${name}’s mouth.`;
  return selectedRecipe === 'boba'
    ? `Drag the boba to ${name}’s mouth for a sip.`
    : `Drag a fresh slice to ${name}’s mouth.`;
}

function setBusy(value) {
  busy = value;
  changeMonster.disabled = value;
  titleMenuButton.disabled = value;
  refill.disabled = value;
  menuDrawerToggle.disabled = value;
  journalDrawerToggle.disabled = value;
  recipeButtons.forEach((button) => { button.disabled = value; });
  tickle.setAttribute('aria-disabled', String(value));
  restartIdleDance();
}

function focusAfterAction(previous, next) {
  if (next && (document.activeElement === previous || document.activeElement === document.body)) {
    next.focus({ preventScroll: true });
  }
}

for (const choice of monsterChoices) {
  choice.addEventListener('click', () => {
    if (choice.disabled || scene.dataset.stage !== 'choose') return;
    selectedMonster = choice.dataset.choose;
    const guest = monsters[selectedMonster];
    scene.dataset.monster = selectedMonster;
    scene.dataset.pose = 'idle';
    monsterSprite.src = `public/gen/${selectedMonster}.png`;
    monsterSprite.alt = guest.alt;
    const isNewGuest = Object.hasOwn(folkloreGuests, selectedMonster);
    monster.classList.toggle('folklore-guest', isNewGuest);
    if (isNewGuest) {
      monster.style.setProperty('--lid-tint', guest.eyes);
      for (const key of ['mouth-y', 'eye-y', 'left-eye-x', 'right-eye-x', 'eye-width', 'eye-height']) {
        const value = guest.face?.[key];
        if (value === undefined) monster.style.removeProperty(`--${key}`);
        else monster.style.setProperty(`--${key}`, `${value}%`);
      }
    }
    tickle.setAttribute('aria-label', `Tickle ${guest.name}`);
    tickle.title = `Tickle ${guest.name}`;
    monsterNameKo.textContent = guest.nameKo;
    syncCravingPill();
    changeMonster.hidden = false;
    const stage = selectedRecipe ? recipeProgress[selectedRecipe] : 'greet';
    showStage(stage);

    if (stage === 'greet') {
      focusAfterAction(choice, menuDrawerToggle);
      return;
    }

    const nextControl = {
      fill: ingredientButtons.find((button) => !button.disabled),
      roll,
      slice: cutGuides.find((guide) => !guide.disabled),
      feed: slices.find((slice) => !slice.hidden) || refill,
      pearls: bobaTools[0],
      pour: bobaTools[1],
      straw: bobaTools[2],
      serve: bobaServing.hidden ? refill : bobaServing,
      press: dough.find((ball) => !ball.disabled),
      chips: cookieChips,
      'open-oven': openCookieOven,
      bake: bakeCookies,
      share: cookies.find((cookie) => !cookie.hidden) || refill
    };
    const recipe = recipes[selectedRecipe];
    const snackControl = stage === recipe.ready ? recipe.servings.find((piece) => !piece.hidden) || refill : recipe.tool;
    focusAfterAction(choice, nextControl[stage] || snackControl);
  });
}

function resetAllPlates() {
  selectedRecipe = null;
  for (const [id, recipe] of Object.entries(recipes)) {
    recipeProgress[id] = recipe.start;
    recipe.servings.forEach((piece) => { piece.hidden = true; });
  }
  fillings.forEach((filling) => { filling.hidden = true; });
  [...ingredientButtons, ...cutGuides, ...dough].forEach((button) => { button.disabled = false; });
  dough.forEach((ball) => {
    ball.classList.remove('pressed');
    ball.querySelector('.dough-sprite').src = 'public/gen/prep/cookie-dough-ball.png';
  });
}

changeMonster.addEventListener('click', () => {
  if (activeDrag || busy || scene.dataset.stage === 'choose') return;
  if (selectedRecipe) recipeAudio[selectedRecipe]?.pause();
  stopPrepSound();
  resetAllPlates();
  scene.dataset.pose = 'idle';
  showStage('choose');
  focusAfterAction(changeMonster, monsterChoices.find((choice) => choice.dataset.choose === selectedMonster));
});

for (const button of recipeButtons) {
  button.addEventListener('click', () => {
    const group = recipeGroups.get(button.dataset.familyCard);
    const nextRecipe = group?.selected || button.dataset.recipeChoice;
    const isMultiFamilyCard = Boolean(button.dataset.familyCard && group && group.options.children.length > 1);
    if (activeDrag || busy) return;
    if (nextRecipe === selectedRecipe) {
      if (!isMultiFamilyCard) setMenuDrawerOpen(false);
      return;
    }
    if (selectedRecipe) recipeAudio[selectedRecipe]?.pause();
    stopPrepSound();
    selectedRecipe = nextRecipe;
    const family = extraSnackRecipes[selectedRecipe]?.group;
    if (family) recipeGroups.get(family).selected = selectedRecipe;
    scene.dataset.pose = 'idle';
    showStage(recipeProgress[selectedRecipe]);
    if (!isMultiFamilyCard) setMenuDrawerOpen(false);
  });
}

function bindGesture(button, { move, drop, cancel, activate, start }) {
  let suppressClick = false;

  button.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || !event.isPrimary || activeDrag || busy || button.disabled) return;
    suppressClick = false;
    activeDrag = { button, id: event.pointerId, x: event.clientX, y: event.clientY, cancel: () => cancelDrag(event) };
    restartIdleDance();
    button.setPointerCapture(event.pointerId);
    start?.(event);
  });

  button.addEventListener('pointermove', (event) => {
    if (activeDrag?.button !== button || activeDrag.id !== event.pointerId) return;
    const x = event.clientX - activeDrag.x;
    const y = event.clientY - activeDrag.y;
    suppressClick ||= Math.hypot(x, y) > (event.pointerType === 'touch' ? 8 : 6);
    if (suppressClick) move?.(event, x, y);
  });

  button.addEventListener('pointerup', (event) => {
    if (activeDrag?.button !== button || activeDrag.id !== event.pointerId) return;
    const x = event.clientX - activeDrag.x;
    const y = event.clientY - activeDrag.y;
    activeDrag = null;
    suppressClick ||= Math.hypot(x, y) > (event.pointerType === 'touch' ? 8 : 6);
    if (suppressClick) drop?.(event, x, y);
    else cancel?.();
    restartIdleDance();
  });

  function cancelDrag(event) {
    if (activeDrag?.button !== button || activeDrag.id !== event.pointerId) return;
    activeDrag = null;
    suppressClick = true;
    if (button.hasPointerCapture?.(event.pointerId)) button.releasePointerCapture(event.pointerId);
    cancel?.();
    restartIdleDance();
  }

  button.addEventListener('pointercancel', cancelDrag);
  button.addEventListener('lostpointercapture', cancelDrag);
  button.addEventListener('click', (event) => {
    if (event.detail === 0 || !suppressClick) activate?.(event);
    suppressClick = false;
  });
}

window.screen.orientation?.addEventListener('change', () => activeDrag?.cancel());

function overTarget(target, event) {
  const bounds = target.getBoundingClientRect();
  const touch = event.pointerType === 'touch';
  const margin = touch ? 10 : 0;
  const y = event.clientY - (touch ? 18 : 0);
  return event.clientX >= bounds.left - margin && event.clientX <= bounds.right + margin
    && y >= bounds.top - margin && y <= bounds.bottom + margin;
}

function movePrepTool(tool, event, x, y) {
  tool.classList.add('dragging');
  const lift = event.pointerType === 'touch' ? 18 : 0;
  tool.style.transform = `translate(${x}px, ${y - lift}px)`;
}

ingredientButtons.forEach((button, index) => {
  function clearDrag() {
    button.classList.remove('dragging');
    button.style.removeProperty('transform');
    mat.classList.remove('drop-ready');
  }

  function addFilling() {
    if (busy || button.disabled || scene.dataset.stage !== 'fill') return;
    playPrepSound('fill');
    fillings[index].hidden = false;
    button.disabled = true;
    const next = ingredientButtons.find((ingredient) => !ingredient.disabled);
    if (next) {
      focusAfterAction(button, next);
    } else if (!reducedMotion.matches) {
      setBusy(true);
      instruction.textContent = 'All fillings laid out! Getting ready to roll…';
      setTimeout(() => {
        showStage('roll');
        setBusy(false);
        focusAfterAction(button, roll);
      }, 320);
    } else {
      showStage('roll');
      focusAfterAction(button, roll);
    }
  }

  bindGesture(button, {
    move(event, x, y) {
      movePrepTool(button, event, x, y);
      mat.classList.toggle('drop-ready', overTarget(mat, event));
    },
    drop(event) {
      clearDrag();
      if (overTarget(mat, event)) addFilling();
    },
    cancel: clearDrag,
    activate: addFilling
  });
});

function finishRoll() {
  if (busy || scene.dataset.stage !== 'roll') return;
  playPrepSound('roll');
  if (!reducedMotion.matches) {
    setBusy(true);
    roll.disabled = true;
    mat.style.setProperty('--fold', '0.22');
    instruction.textContent = 'Rolling the kimbap tight…';
    setTimeout(() => {
      resetRollDrag();
      roll.disabled = false;
      showStage('slice');
      setBusy(false);
      focusAfterAction(roll, cutGuides[0]);
    }, 340);
  } else {
    showStage('slice');
    focusAfterAction(roll, cutGuides[0]);
  }
}

bindGesture(roll, {
  move(event, x, y) {
    const lift = Math.min(0, Math.max(-60, y));
    roll.style.transform = 'translateY(' + lift + 'px)';
    mat.style.setProperty('--fold', String(Math.max(.35, 1 + lift / 100)));
  },
  drop(event, x, y) {
    if (y < -(event.pointerType === 'touch' ? 25 : 32)) finishRoll();
    resetRollDrag();
  },
  cancel: resetRollDrag,
  activate: finishRoll
});

function resetRollDrag() {
  roll.style.removeProperty('transform');
  mat.style.removeProperty('--fold');
}

cutGuides.forEach((guide) => {
  function finishCut() {
    if (guide.disabled || scene.dataset.stage !== 'slice') return;
    playPrepSound('slice');
    guide.disabled = true;
    const next = cutGuides.find((cut) => !cut.disabled);
    if (next) {
      instruction.textContent = 'One cut left. Swipe down the other guide.';
      focusAfterAction(guide, next);
      return;
    }

    const pieceCount = cutGuides.filter((cut) => cut.disabled).length + 1;
    setBusy(true);
    setTimeout(() => {
      slices.slice(0, pieceCount).forEach((slice) => { slice.hidden = false; });
      showStage('feed');
      setBusy(false);
      focusAfterAction(guide, slices[0]);
    }, reducedMotion.matches ? 0 : 240);
  }

  bindGesture(guide, {
    move(event, x, y) {
      guide.style.setProperty('--cut-depth', Math.max(0, Math.min(54, y)) + 'px');
    },
    drop(event, x, y) {
      guide.style.removeProperty('--cut-depth');
      if (y > (event.pointerType === 'touch' ? 23 : 28)) finishCut();
    },
    cancel() { guide.style.removeProperty('--cut-depth'); },
    activate: finishCut
  });
});

bobaTools.forEach((tool, index) => {
  const next = bobaTools[index + 1];

  function resetTool() {
    tool.classList.remove('dragging');
    tool.style.removeProperty('transform');
    drinkStation.classList.remove('drop-ready');
  }

  function completeStep() {
    if (busy || selectedRecipe !== 'boba' || scene.dataset.stage !== tool.dataset.bobaStep) return;
    const stepKey = tool.dataset.bobaStep;
    playPrepSound(stepKey);
    if (next) {
      if (reducedMotion.matches) {
        showStage(next.dataset.bobaStep);
        focusAfterAction(tool, next);
        return;
      }
      setBusy(true);
      tool.disabled = true;
      const fxClass = stepKey === 'pearls' ? 'adding-pearls' : 'pouring-tea';
      drinkStation.classList.add(fxClass);
      instruction.textContent = stepKey === 'pearls' ? 'Dropping glossy tapioca pearls into the cup…' : 'Pouring caramel milk tea and snapping on the lid…';
      setTimeout(() => {
        drinkStation.classList.remove(fxClass);
        tool.disabled = false;
        showStage(next.dataset.bobaStep);
        setBusy(false);
        focusAfterAction(tool, next);
      }, stepKey === 'pearls' ? 460 : 720);
      return;
    }

    setBusy(true);
    tool.disabled = true;
    drinkStation.classList.add('straw-in');
    instruction.textContent = 'Popping the lilac straw through the domed lid…';
    setTimeout(() => {
      bobaServing.hidden = false;
      showStage('serve');
      drinkStation.classList.remove('straw-in');
      tool.disabled = false;
      setBusy(false);
      focusAfterAction(tool, bobaServing);
    }, reducedMotion.matches ? 0 : 380);
  }

  bindGesture(tool, {
    move(event, x, y) {
      movePrepTool(tool, event, x, y);
      drinkStation.classList.toggle('drop-ready', overTarget(drinkStation, event));
    },
    drop(event) {
      resetTool();
      if (overTarget(drinkStation, event)) completeStep();
    },
    cancel: resetTool,
    activate: completeStep
  });
});

for (const ball of dough) {
  ball.addEventListener('click', () => {
    if (busy || scene.dataset.stage !== 'press' || ball.disabled) return;
    playPrepSound('press');
    ball.classList.add('pressed', 'squishing');
    ball.querySelector('.dough-sprite').src = 'public/gen/prep/cookie-dough-flat.png';
    setTimeout(() => ball.classList.remove('squishing'), 280);
    ball.disabled = true;
    const remaining = dough.find((piece) => !piece.disabled);
    if (remaining) {
      instruction.textContent = 'Press the other dough ball flat.';
      focusAfterAction(ball, remaining);
    } else if (!reducedMotion.matches) {
      setBusy(true);
      instruction.textContent = 'Both cookie rounds pressed flat!';
      setTimeout(() => {
        showStage('chips');
        setBusy(false);
        focusAfterAction(ball, cookieChips);
      }, 360);
    } else {
      showStage('chips');
      focusAfterAction(ball, cookieChips);
    }
  });
}

function clearChipDrag() {
  cookieChips.classList.remove('dragging');
  cookieChips.style.removeProperty('transform');
  cookieStation.classList.remove('drop-ready');
}

function addChips() {
  if (busy || scene.dataset.stage !== 'chips') return;
  playPrepSound('chips');
  if (reducedMotion.matches) {
    dough.forEach((ball) => { ball.querySelector('.dough-sprite').src = 'public/gen/prep/cookie-dough-chips.png'; });
    showStage('open-oven');
    focusAfterAction(cookieChips, openCookieOven);
    return;
  }
  setBusy(true);
  cookieChips.disabled = true;
  cookieTray.classList.add('chip-sprinkling');
  instruction.textContent = 'Sprinkling dark chocolate chips onto both cookies…';
  setTimeout(() => {
    dough.forEach((ball) => {
      ball.querySelector('.dough-sprite').src = 'public/gen/prep/cookie-dough-chips.png';
      ball.classList.add('squishing');
      setTimeout(() => ball.classList.remove('squishing'), 280);
    });
  }, 190);
  setTimeout(() => {
    cookieTray.classList.remove('chip-sprinkling');
    cookieChips.disabled = false;
    showStage('open-oven');
    setBusy(false);
    focusAfterAction(cookieChips, openCookieOven);
  }, 700);
}

bindGesture(cookieChips, {
  move(event, x, y) {
    movePrepTool(cookieChips, event, x, y);
    cookieStation.classList.toggle('drop-ready', overTarget(cookieStation, event));
  },
  drop(event) {
    clearChipDrag();
    if (overTarget(cookieStation, event)) addChips();
  },
  cancel: clearChipDrag,
  activate: addChips
});

function handleOpenCookieOven() {
  if (busy || scene.dataset.stage !== 'open-oven') return;
  playPrepSound('press');
  if (reducedMotion.matches) {
    showStage('bake');
    focusAfterAction(openCookieOven, bakeCookies);
    return;
  }
  setBusy(true);
  openCookieOven.disabled = true;
  cookieOvenDoor.hidden = true;
  cookieOven.dataset.applianceState = 'open';
  instruction.textContent = 'Swinging the little oven door open…';
  setTimeout(() => {
    openCookieOven.disabled = false;
    showStage('bake');
    setBusy(false);
    focusAfterAction(openCookieOven, bakeCookies);
  }, 480);
}

openCookieOven.addEventListener('click', handleOpenCookieOven);
cookieOvenDoor.addEventListener('click', handleOpenCookieOven);

function clearBakeDrag() {
  bakeCookies.classList.remove('dragging');
  bakeCookies.style.removeProperty('transform');
  cookieStation.classList.remove('drop-ready');
}

function startCookieBake() {
  if (busy || scene.dataset.stage !== 'bake') return;
  playPrepSound('bake');
  setBusy(true);
  bakeCookies.disabled = true;
  cookieOven.dataset.applianceState = 'baking';
  cookieStation.classList.add('baking');
  instruction.textContent = 'Oven door shut! Baking both golden cookies…';
  setTimeout(() => {
    cookies.forEach((cookie) => { cookie.hidden = false; });
    showStage('share');
    cookieStation.classList.remove('baking');
    bakeCookies.disabled = false;
    setBusy(false);
    focusAfterAction(bakeCookies, cookies[0]);
  }, reducedMotion.matches ? 0 : 1080);
}

bindGesture(bakeCookies, {
  move(event, x, y) {
    movePrepTool(bakeCookies, event, x, y);
    cookieStation.classList.toggle('drop-ready', overTarget(cookieStation, event));
  },
  drop(event) {
    clearBakeDrag();
    if (overTarget(cookieStation, event)) startCookieBake();
  },
  cancel: clearBakeDrag,
  activate: startCookieBake
});

for (const [id, recipe] of Object.entries(extraRecipes)) {
  const { tool, station, panel, stages, hotspot, applianceStage, stageImgs } = recipe;

  function clearTool() {
    tool.classList.remove('dragging');
    tool.style.removeProperty('transform');
    station.classList.remove('drop-ready', 'touch-aim');
  }

  function finishSnackStep() {
    if (busy || selectedRecipe !== id) return;
    const index = stages.findIndex((step) => step.stage === scene.dataset.stage);
    if (index < 0) return;
    const step = stages[index];
    const next = stages[index + 1];
    playPrepSound(step.sound);
    pulseHaptic(step.fx === 'ignite' || step.fx === 'door-open' || step.fx === 'slice' ? 14 : 10);
    function advance() {
      panel.classList.remove('working');
      tool.disabled = false;
      if (next) {
        showStage(next.stage);
        focusAfterAction(tool, tool);
      } else {
        recipe.servings.forEach((serving) => { serving.hidden = false; });
        showStage(recipe.ready);
        focusAfterAction(tool, recipe.servings[0]);
      }
      setBusy(false);
    }

    if (!reducedMotion.matches) {
      setBusy(true);
      tool.disabled = true;
      hotspot.hidden = true;
      const fx = step.fx || 'drop';
      const single = step.stageCount === 1;
      const swapImg = (idx) => {
        const img = stageImgs[idx];
        if (!img || !step.workingArt) return;
        img.hidden = false;
        img.src = step.workingArt;
        img.classList.remove('stage-pop');
        void img.offsetWidth;
        img.classList.add('stage-pop');
      };
      const applyWorkingArt = () => {
        if (!step.workingArt) return;
        stageImgs.forEach((img, idx) => {
          const show = !single || idx === 0;
          img.hidden = !show;
          if (show) swapImg(idx);
        });
      };
      if (fx === 'door-open') applianceStage.dataset.applianceState = 'open';
      if (fx === 'ignite') applianceStage.dataset.applianceState = 'hot';
      if (step.station === 'oven' && step.applianceState === 'open') applianceStage.dataset.applianceState = 'baking';
      if (step.station === 'fridge' && step.applianceState === 'open') applianceStage.dataset.applianceState = 'chilling';
      panel.classList.add('working');
      if (step.working) instruction.textContent = step.working;
      if (step.workingArt) {
        if (fx === 'pour' && !single) {
          setTimeout(() => swapImg(0), 230);
          setTimeout(() => swapImg(1), 520);
        } else {
          const swapDelay = (fx === 'pour' || fx === 'sprinkle' || fx === 'slice') && step.stageArt ? 220 : 0;
          if (swapDelay) setTimeout(applyWorkingArt, swapDelay);
          else applyWorkingArt();
        }
      }
      const duration = step.revealSprite || fx === 'bake' || fx === 'chill' || fx === 'fry' || fx === 'simmer' || fx === 'frost'
        ? 920
        : fx === 'pour' ? (single ? 740 : 860) : fx === 'sprinkle' ? 660 : 500;
      setTimeout(advance, duration);
    } else {
      advance();
    }
  }

  hotspot.addEventListener('click', finishSnackStep);

  // Allow swiping directly across the cutting board / bottle on swipe-gesture steps (natural on touchscreens)
  (() => {
    let stageSwipe = null;
    applianceStage.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || !event.isPrimary || activeDrag || busy || selectedRecipe !== id || tool.dataset.gesture !== 'swipe') return;
      stageSwipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
      applianceStage.setPointerCapture?.(event.pointerId);
    });
    applianceStage.addEventListener('pointermove', (event) => {
      if (!stageSwipe || stageSwipe.id !== event.pointerId) return;
      const dist = Math.hypot(event.clientX - stageSwipe.x, event.clientY - stageSwipe.y);
      if (dist > (event.pointerType === 'touch' ? 24 : 30)) {
        stageSwipe = null;
        if (applianceStage.hasPointerCapture?.(event.pointerId)) applianceStage.releasePointerCapture(event.pointerId);
        finishSnackStep();
      }
    });
    const clearStageSwipe = (event) => {
      if (!stageSwipe || stageSwipe.id !== event.pointerId) return;
      stageSwipe = null;
      if (applianceStage.hasPointerCapture?.(event.pointerId)) applianceStage.releasePointerCapture(event.pointerId);
    };
    applianceStage.addEventListener('pointerup', clearStageSwipe);
    applianceStage.addEventListener('pointercancel', clearStageSwipe);
  })();

  bindGesture(tool, {
    start(event) {
      if (tool.dataset.gesture === 'drag' && event.pointerType === 'touch') station.classList.add('touch-aim');
    },
    move(event, x, y) {
      if (tool.dataset.gesture === 'tap') return;
      if (tool.dataset.gesture === 'drag') {
        movePrepTool(tool, event, x, y);
        station.classList.toggle('drop-ready', overTarget(station, event));
      } else {
        tool.classList.add('dragging');
        tool.style.transform = `translateX(${Math.max(-26, Math.min(26, x))}px)`;
      }
    },
    drop(event, x) {
      clearTool();
      if ((tool.dataset.gesture === 'drag' && overTarget(station, event))
          || (tool.dataset.gesture === 'swipe' && Math.abs(x) > (event.pointerType === 'touch' ? 22 : 27))) finishSnackStep();
    },
    cancel: clearTool,
    activate: finishSnackStep
  });
}

function feedingPoint(event) {
  return { x: event.clientX, y: event.clientY - (event.pointerType === 'touch' ? 44 : 0) };
}

function canBite(slice, point, touch) {
  const target = mouth.getBoundingClientRect();
  const radius = slice.offsetWidth * 0.16 + (touch ? 12 : 0);
  const x = (point.x - target.left - target.width / 2) / (target.width / 2 + radius);
  const y = (point.y - target.top - target.height / 2) / (target.height / 2 + radius);
  return x * x + y * y <= 1;
}

function bite(slice) {
  const recipeId = selectedRecipe;
  const recipe = recipes[recipeId];
  if (busy || slice.disabled || slice.hidden || scene.dataset.stage !== recipe.ready || !recipe.servings.includes(slice)) return;
  stopPrepSound();
  const guestId = selectedMonster;
  const guest = monsters[guestId];
  const taste = tastingReaction(guestId, recipeId);
  const sip = recipeId === 'boba' || recipe.snack?.drink;
  const moveFocus = document.activeElement === slice;
  slice.hidden = true;
  recipe.servings.forEach((piece) => { piece.disabled = true; });
  setBusy(true);
  pulseHaptic(16);
  unlockNotice.hidden = true;
  hideMonsterThought();
  scene.dataset.pose = sip ? 'sip' : 'chew';
  if (sip) sipCupSprite.src = `public/gen/${recipeId}.png`;
  biteCue.textContent = recipe.snack?.cue || (sip ? 'Sip!' : recipeId === 'cookies' ? 'Munch!' : guest.biteCue || 'Crunch!');
  instruction.textContent = biteCue.textContent;

  if (!muted && readyAudio.has(recipeId)) {
    const audio = recipeAudio[recipeId];
    audio.currentTime = 0;
    const volume = sip ? 0.66 : recipeId === 'cookies' || recipe.snack ? 0.65 : guest.volume ?? 0.64;
    audio.volume = volume * effectsLevel;
    audio.play().catch(() => {
      readyAudio.delete(recipeId);
      updateSoundControl();
    });
  }

  setTimeout(() => {
    scene.dataset.pose = taste.pose;
    const { masterStatus } = recordTasting(guestId, recipeId);
    const remaining = recipe.servings.filter((piece) => !piece.hidden);
    recipe.servings.forEach((piece) => { piece.disabled = false; });
    const bubbleTone = masterStatus === 'newly-solved' ? 'love' : taste.pose === 'hot' ? 'hot' : taste.level;
    const bubbleText = masterStatus === 'newly-solved'
      ? `★ You deduced my mystery craving! ${taste.reaction}`
      : masterStatus === 'unsolved'
        ? `${taste.reaction} (Still craving my mystery snack—check the Journal!)`
        : taste.reaction;
    if (masterStatus === 'newly-solved' && taste.pose !== 'hot') scene.dataset.pose = 'happy';
    showMonsterThought(bubbleText, bubbleTone);
    instruction.textContent = feedingInstruction();
    refill.hidden = remaining.length > 0;
    setBusy(false);
    if (moveFocus) focusAfterAction(slice, remaining[0] || refill);
  }, sip ? 720 : guest.chewDuration ?? 570);
}

Object.values(recipes).flatMap((recipe) => recipe.servings).forEach((slice) => {
  let home;
  let returnTimer;

  function positionSlice(x, y) {
    const bounds = scene.getBoundingClientRect();
    slice.style.left = (x - bounds.left - scene.clientLeft) + 'px';
    slice.style.top = (y - bounds.top - scene.clientTop) + 'px';
  }

  function dockSlice() {
    clearTimeout(returnTimer);
    slice.classList.remove('dragging', 'returning');
    slice.style.removeProperty('left');
    slice.style.removeProperty('top');
  }

  function returnSlice() {
    scene.dataset.pose = 'idle';
    if (reducedMotion.matches || !slice.classList.contains('dragging')) {
      dockSlice();
    } else {
      slice.classList.add('returning');
      const anchor = slice === bobaServing ? { x: 0.63, y: 0.06 }
        : slice.classList.contains('soda-serving') ? { x: 0.5, y: 0.09 } : { x: 0.5, y: 0.5 };
      positionSlice(home.left + home.width * anchor.x, home.top + home.height * anchor.y);
      returnTimer = setTimeout(dockSlice, 165);
    }
  }

  bindGesture(slice, {
    start() {
      dockSlice();
      hideMonsterThought();
      home = slice.getBoundingClientRect();
    },
    move(event) {
      const point = feedingPoint(event);
      slice.classList.add('dragging');
      const touch = event.pointerType === 'touch';
      positionSlice(point.x, point.y);
      scene.dataset.pose = canBite(slice, point, touch) ? 'ready' : 'idle';
      instruction.textContent = feedingInstruction();
    },
    drop(event) {
      if (canBite(slice, feedingPoint(event), event.pointerType === 'touch')) {
        dockSlice();
        bite(slice);
      } else {
        returnSlice();
      }
    },
    cancel() {
      if (slice.classList.contains('dragging')) returnSlice();
    },
    activate(event) {
      if (event.detail === 0) bite(slice);
    }
  });
});

refill.addEventListener('click', () => {
  if (activeDrag || busy || !selectedRecipe) return;
  recipeAudio[selectedRecipe]?.pause();
  stopPrepSound();
  scene.dataset.pose = 'idle';
  const recipe = recipes[selectedRecipe];
  recipe.servings.forEach((piece) => { piece.hidden = true; });
  if (selectedRecipe === 'kimbap') {
    fillings.forEach((filling) => { filling.hidden = true; });
    [...ingredientButtons, ...cutGuides].forEach((button) => { button.disabled = false; });
  }
  if (selectedRecipe === 'cookies') {
    for (const ball of dough) {
      ball.classList.remove('pressed');
      ball.querySelector('.dough-sprite').src = 'public/gen/prep/cookie-dough-ball.png';
      ball.disabled = false;
    }
  }
  showStage(recipe.start);
  const firstControl = { kimbap: ingredientButtons[0], boba: bobaTools[0], cookies: dough[0] };
  focusAfterAction(refill, firstControl[selectedRecipe] || recipe.tool);
});

tickle.addEventListener('click', () => {
  if (busy || activeDrag || monster.hidden) return;
  setBusy(true);
  pulseHaptic([14, 38, 14]);
  scene.dataset.pose = 'laugh';
  showMonsterThought(`${monsters[selectedMonster].name} giggles!`, 'laugh');

  if (!muted && !giggleAudio.error && giggleAudio.readyState >= 2) {
    giggleAudio.currentTime = 0;
    giggleAudio.volume = 0.66 * effectsLevel;
    giggleAudio.playbackRate = monsters[selectedMonster].giggleRate ?? (selectedMonster === 'imugi' ? 0.94 : 1.05);
    giggleAudio.play().catch(() => {});
  }

  setTimeout(() => {
    scene.dataset.pose = 'idle';
    setBusy(false);
  }, 920);
});

sound.addEventListener('click', () => {
  muted = !muted;
  Object.values(recipeAudio).forEach((audio) => { audio.muted = muted; });
  giggleAudio.muted = muted;
  unlockAudio.muted = muted;
  if (muted) {
    stopPrepSound();
    unlockAudio.pause();
    backgroundMusic.pause();
  }
  updateSoundControl();
  restartIdleDance();
});

function resetGameProgress() {
  stopPrepSound();
  unlockAudio.pause();
  clearTimeout(winCelebrationTimer);
  clearWinGiggles();
  if (winCelebration) winCelebration.hidden = true;
  masterSolved.clear();
  winCelebrated = false;
  try {
    localStorage.removeItem(masterSolvedKey);
    localStorage.removeItem(winCelebratedKey);
  } catch {
    // Master craving state was already reset in memory.
  }
  if (selectedRecipe) recipeAudio[selectedRecipe]?.pause();
  for (const [id, recipe] of Object.entries(recipes)) {
    tasters[id].clear();
    try {
      localStorage.removeItem(`monster-mukbang:${id}-tasters`);
    } catch {
      // The current visit can still be reset when storage is unavailable.
    }
    recipeProgress[id] = recipe.start;
    recipe.servings.forEach((piece) => { piece.hidden = true; });
  }
  fillings.forEach((filling) => { filling.hidden = true; });
  [...ingredientButtons, ...cutGuides, ...dough].forEach((button) => { button.disabled = false; });
  dough.forEach((ball) => {
    ball.classList.remove('pressed');
    ball.querySelector('.dough-sprite').src = 'public/gen/prep/cookie-dough-ball.png';
  });
  for (const group of recipeGroups.values()) group.selected = group.initial;
  selectedMonster = 'dokkaebi';
  selectedRecipe = null;
  scene.dataset.pose = 'idle';
  setMenuDrawerOpen(false);
  updateRosterProgress();
  showStage('choose');
}
