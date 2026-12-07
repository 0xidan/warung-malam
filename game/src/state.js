// state.js — the single mutable game state: story flags, inventory,
// Raka's position and walk target, dialogue queue, stats and the win.
// Everything else reads or writes through here.

import { FLOOR_Y } from './config.js';

export function createState() {
  return {
    // Story flags, set by puzzles.js as the hunt progresses.
    flags: {
      metSari: false,    // Bu Sari told what she saw
      clueFound: false,  // flashlight found Kiko's trail in the display case
      radioHeard: false, // the radio jingle woke the cat
      catFed: false,     // Kiko traded places for the krupuk
      hasKey: false,     // the padlock key is in the inventory
      won: false,        // the padlock clicked shut
    },
    // Inventory items by id: 'senter' (flashlight), 'krupuk' (crackers),
    // 'tutup' (bottle cap, a souvenir), 'kunci' (the padlock key).
    inventory: ['senter', 'krupuk'],
    selectedItem: null,

    // Raka on stage.
    raka: { x: 640, y: FLOOR_Y, face: -1, walkPhase: 0, moving: false },
    walkTarget: null,      // {x, after} while walking
    pendingAction: null,   // runs when Raka arrives

    // Dialogue: queue of {who, text} or {choice:[...]} entries.
    dialogue: null,
    dialogueIndex: 0,
    charsShown: 0,

    // Close-up overlay: null | 'etalase'
    closeup: null,

    // Stats for the win screen and the HUD.
    startedAt: 0,
    moves: 0,
    hintsUsed: 0,
    elapsedBeforeWin: 0,

    // Mouse.
    mouse: { x: 0, y: 0, inside: false },
    hoverHotspot: null,

    // Animation clock (seconds, advanced by main.js).
    t: 0,
    radioOn: false,
    lampSway: 0,
  };
}

// Add an item once; returns true when it was new.
export function giveItem(state, id) {
  if (state.inventory.includes(id)) return false;
  state.inventory.push(id);
  return true;
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}
