// game.js — the controller for Pip and the Sleeping Clock.
// Wires the painted scene to the hotspots, the dialogue bar, the inventory
// strip and the cursor's verb label; answers every click at once, with no waiting.

import { paintScene } from './scene.js';
import {
  freshState, OPENING_LINE, clickHotspot, hotspotVerb, itemName,
  shotState, shotLine,
} from './story.js';
import { playSound } from './sound.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const speakerEl = document.getElementById('speaker');
const lineEl = document.getElementById('line');
const toastEl = document.getElementById('toast');
const bannerEl = document.getElementById('banner');
const cursorLabel = document.getElementById('cursor-label');
const stage = document.getElementById('stage');
const hotspots = [...document.querySelectorAll('.hotspot')];
const slots = [...document.querySelectorAll('.slot')];

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const state = shot ? shotState(shot) : freshState();

let toastTimer = 0;

function showToast(text) {
  toastEl.textContent = text;
  toastEl.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { toastEl.hidden = true; }, 2600);
}

function say(speaker, line) {
  speakerEl.textContent = speaker;
  lineEl.textContent = line;
}

function refreshInventory() {
  for (const slot of slots) {
    const item = slot.dataset.item;
    const visible = item === 'key' || item === 'oil' || (item === 'crank' && state.crankFound);
    slot.hidden = !visible;
    slot.classList.toggle('selected', state.selectedItem === item);
    slot.classList.toggle('used', (item === 'key' && state.usedKey) || (item === 'oil' && state.usedOil));
  }
}

function repaint() {
  paintScene(ctx, state);
  refreshInventory();
  bannerEl.hidden = !state.won;
}

function answerClick(result) {
  say(result.speaker, result.line);
  playSound(result.sound || 'click');
  if (result.toast) showToast(result.toast);
  repaint();
}

for (const spot of hotspots) {
  spot.addEventListener('click', () => answerClick(clickHotspot(spot.dataset.hotspot, state)));
  spot.addEventListener('mousemove', (event) => {
    const rect = stage.getBoundingClientRect();
    cursorLabel.textContent = hotspotVerb(spot.dataset.hotspot, state);
    cursorLabel.style.left = `${event.clientX - rect.left}px`;
    cursorLabel.style.top = `${event.clientY - rect.top}px`;
    cursorLabel.hidden = false;
  });
  spot.addEventListener('mouseleave', () => { cursorLabel.hidden = true; });
  spot.addEventListener('focus', () => {
    cursorLabel.textContent = hotspotVerb(spot.dataset.hotspot, state);
    const rect = spot.getBoundingClientRect();
    const stageRect = stage.getBoundingClientRect();
    cursorLabel.style.left = `${rect.left - stageRect.left}px`;
    cursorLabel.style.top = `${rect.bottom - stageRect.top + 6}px`;
    cursorLabel.hidden = false;
  });
  spot.addEventListener('blur', () => { cursorLabel.hidden = true; });
}

for (const slot of slots) {
  slot.addEventListener('click', () => {
    if (slot.hidden) return;
    const item = slot.dataset.item;
    state.selectedItem = state.selectedItem === item ? null : item;
    playSound('click');
    if (state.selectedItem) {
      say('Pip', `${itemName(item)} in hand — now click something to use it on.`);
    } else {
      say('Pip', `${itemName(item)} put away.`);
    }
    repaint();
  });
}

document.getElementById('again').addEventListener('click', () => {
  Object.assign(state, freshState());
  say('Pip', OPENING_LINE);
  playSound('click');
  repaint();
});

// Keyboard: number keys 1-3 pick an inventory item, Esc puts it away.
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && state.selectedItem) {
    state.selectedItem = null;
    say('Pip', 'Put away.');
    repaint();
  }
  const pick = { 1: 'key', 2: 'oil', 3: 'crank' }[event.key];
  if (pick && (pick !== 'crank' || state.crankFound)) {
    state.selectedItem = state.selectedItem === pick ? null : pick;
    playSound('click');
    repaint();
  }
});

// Screenshot beats open on their own line, exactly as playing would say it.
if (shot) {
  const opening = shotLine(shot);
  say(opening.speaker, opening.line);
  if (shot === 'finale') playSound('chime');
} else {
  say('Pip', OPENING_LINE);
}
repaint();

// Exposed for play-testing: the live state, read-only from the console.
window.__pip = {
  state,
  say: (speaker, line) => say(speaker, line),
  click: (hotspot) => answerClick(clickHotspot(hotspot, state)),
};
