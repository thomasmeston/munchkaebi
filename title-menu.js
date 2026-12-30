const titleScreen = document.querySelector('#title-screen');
const startGameButton = document.querySelector('#start-game');
const returnTitle = document.querySelector('#return-title');
const musicSlider = document.querySelector('#music-level');
const effectsSlider = document.querySelector('#effects-level');
const musicReadout = document.querySelector('#music-level-value');
const effectsReadout = document.querySelector('#effects-level-value');
const resetDialog = document.querySelector('#reset-dialog');
const startedKey = 'monster-mukbang:started';
const settingsKey = 'monster-mukbang:audio-settings';
let started = Object.values(tasters).some((guests) => guests.size > 0);
let settings = {};

try {
  started ||= localStorage.getItem(startedKey) === '1';
  settings = JSON.parse(localStorage.getItem(settingsKey) || '{}') || {};
} catch {
  // The title and sliders still work when persistent storage is unavailable.
}

function volumeSetting(value, fallback) {
  return Number.isFinite(value) ? Math.round(Math.max(0, Math.min(100, value))) : fallback;
}

function applyAudioSettings() {
  const music = Number(musicSlider.value);
  const effects = Number(effectsSlider.value);
  backgroundMusic.volume = music / 100;
  effectsLevel = effects / 100;
  musicReadout.textContent = `${music}%`;
  effectsReadout.textContent = `${effects}%`;
  restartIdleDance();
}

musicSlider.value = volumeSetting(settings.music, 22);
effectsSlider.value = volumeSetting(settings.effects, 100);
applyAudioSettings();

for (const slider of [musicSlider, effectsSlider]) {
  slider.addEventListener('input', () => {
    applyAudioSettings();
    try {
      localStorage.setItem(settingsKey, JSON.stringify({ music: Number(musicSlider.value), effects: Number(effectsSlider.value) }));
    } catch {
      // The levels remain applied for the current visit.
    }
  });
}

function updateStartLabel() {
  startGameButton.textContent = started ? 'Continue' : 'Start game';
}

updateStartLabel();

startGameButton.addEventListener('click', () => {
  started = true;
  try {
    localStorage.setItem(startedKey, '1');
  } catch {
    // The current visit can continue without storage.
  }
  titleScreen.hidden = true;
  kitchenPage.hidden = false;
  updateStartLabel();
  restartIdleDance();
  refreshBlinking();
  if (scene.dataset.stage === 'choose') monsterChoices.find((choice) => !choice.disabled)?.focus();
  else returnTitle.focus();
});

returnTitle.addEventListener('click', () => {
  if (activeDrag || busy) return;
  stopPrepSound();
  kitchenPage.hidden = true;
  titleScreen.hidden = false;
  restartIdleDance();
  refreshBlinking();
  startGameButton.focus();
});

document.querySelector('#open-settings').addEventListener('click', () => document.querySelector('#settings-dialog').showModal());
document.querySelector('#open-tutorial').addEventListener('click', () => document.querySelector('#tutorial-dialog').showModal());
document.querySelector('#open-reset').addEventListener('click', () => resetDialog.showModal());
document.querySelector('#confirm-reset').addEventListener('click', () => {
  resetGameProgress();
  started = false;
  try {
    localStorage.removeItem(startedKey);
  } catch {
    // The current visit was already reset.
  }
  updateStartLabel();
  resetDialog.close();
  startGameButton.focus();
});
