// main.js — boots WARUNG MALAM, owns the pointer, walks Raka to whatever
// was clicked, types out dialogue and runs the render loop. The rules of
// the hunt live in puzzles.js; this file is only the stage machinery.

import { VIEW_W, VIEW_H, FLOOR_Y, WALK_SPEED, STRIP } from './config.js';
import { createState } from './state.js';
import { drawBackground } from './art.js';
import { drawTono, drawSari, drawCat, drawRaka } from './characters.js';
import { hotspotAt } from './hotspots.js';
import { itemAtSlot, drawInventory, drawEtalaseCloseup } from './inventory.js';
import {
  startDialogue, advanceDialogue, dialogueOpen, drawDialogue, drawBanner, drawWin, hintButtonRect,
} from './dialogue.js';
import { drawHotspotGlow, drawCursor } from './cursor.js';
import { interact, useHint, onCloseupClosed } from './puzzles.js';
import { applyShot } from './shots.js';
import { ensureAudio, clickSoft } from './audio.js';
import { INTRO_LINES } from './story.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createState();
state.startedAt = performance.now();

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) applyShot(state, shot);
else startDialogue(state, INTRO_LINES);

function toGameCoords(ev) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - r.left) * (VIEW_W / r.width),
    y: (ev.clientY - r.top) * (VIEW_H / r.height),
  };
}

canvas.addEventListener('pointermove', (ev) => {
  const p = toGameCoords(ev);
  state.mouse = { x: p.x, y: p.y, inside: true };
  state.hintsHover = false;
  if (!dialogueOpen(state) && !state.closeup && !state.flags.won) {
    state.hoverHotspot = hotspotAt(state, p.x, p.y);
    const hb = hintButtonRect();
    state.hintsHover = p.x >= hb.x && p.x <= hb.x + hb.w && p.y >= hb.y && p.y <= hb.y + hb.h;
  } else {
    state.hoverHotspot = null;
  }
});
canvas.addEventListener('pointerleave', () => { state.mouse.inside = false; });

canvas.addEventListener('pointerdown', (ev) => {
  ensureAudio();
  const p = toGameCoords(ev);
  state.mouse = { x: p.x, y: p.y, inside: true };
  if (state.flags.won) return;
  if (dialogueOpen(state)) { advanceDialogue(state); return; }
  if (state.closeup) {
    state.closeup = null;
    onCloseupClosed(state);
    return;
  }
  // Inventory strip: select, or click again to put back.
  if (p.y >= STRIP.y) {
    const item = itemAtSlot(state, p.x, p.y);
    if (item) {
      state.selectedItem = state.selectedItem === item ? null : item;
      clickSoft();
    } else state.selectedItem = null;
    return;
  }
  // The hint button on the banner.
  const hb = hintButtonRect();
  if (p.x >= hb.x && p.x <= hb.x + hb.w && p.y >= hb.y && p.y <= hb.y + hb.h) {
    walkTo(430, () => useHint(state));
    return;
  }
  const h = hotspotAt(state, p.x, p.y);
  if (h) {
    walkTo(h.walkTo, () => interact(state, h));
  } else {
    // Plain floor: just walk there.
    walkTo(Math.max(70, Math.min(1226, p.x)), null);
  }
});

window.addEventListener('keydown', (ev) => {
  if (ev.key === ' ' || ev.key === 'Enter') {
    ensureAudio();
    if (dialogueOpen(state)) advanceDialogue(state);
    else if (state.closeup) { state.closeup = null; onCloseupClosed(state); }
  }
  if (ev.key === 'Escape') {
    state.selectedItem = null;
    if (state.closeup) { state.closeup = null; onCloseupClosed(state); }
  }
});

// Send Raka walking; `after` runs when he arrives (or at once if close).
function walkTo(x, after) {
  const target = Math.max(56, Math.min(1232, x));
  if (Math.abs(state.raka.x - target) < 9) {
    state.raka.face = target >= state.raka.x ? 1 : -1;
    if (after) after();
    return;
  }
  state.walkTarget = { x: target, after };
  state.raka.moving = true;
}

function update(dt) {
  state.t += dt;
  if (!state.flags.won) state.elapsed = (state.elapsed || 0) + dt;
  // Typewriter.
  if (dialogueOpen(state)) {
    const line = state.dialogue.lines[state.dialogueIndex];
    if (state.charsShown < line.text.length) {
      state.charsShown = Math.min(line.text.length, state.charsShown + dt * 62);
    }
  }
  // Walking.
  const wt = state.walkTarget;
  if (wt) {
    const dx = wt.x - state.raka.x;
    const step = WALK_SPEED * dt;
    state.raka.face = dx >= 0 ? 1 : -1;
    if (Math.abs(dx) <= step) {
      state.raka.x = wt.x;
      state.walkTarget = null;
      state.raka.moving = false;
      if (wt.after) wt.after();
    } else {
      state.raka.x += Math.sign(dx) * step;
      state.raka.walkPhase += dt * 10.5;
    }
  }
}

function render() {
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  drawBackground(ctx, state);
  drawHotspotGlow(ctx, state);
  drawTono(ctx, state);
  drawSari(ctx, state);
  drawCat(ctx, state);
  drawRaka(ctx, state);
  drawBanner(ctx, state);
  drawEtalaseCloseup(ctx, state);
  drawInventory(ctx, state);
  drawDialogue(ctx, state);
  drawWin(ctx, state);
  drawCursor(ctx, state);
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt);
  render();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
