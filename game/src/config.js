// config.js — stage size, palette and tuning constants for WARUNG MALAM.
// Everything visual derives from these numbers so the painted scene, the
// characters and the UI all share one warm night-market palette.

export const VIEW_W = 1280;
export const VIEW_H = 800;

// The floor strip Raka can walk on (y of his feet) and his walk speed.
export const FLOOR_Y = 668;
export const WALK_SPEED = 340; // px per second

// Warm lamplight palette against a deep blue night.
export const PALETTE = {
  nightTop: '#131a3a',
  nightBottom: '#2a2350',
  wallWood: '#5a3a22',
  wallWoodDark: '#41291396',
  counterWood: '#7a4b26',
  counterTop: '#96602f',
  lampGlow: '#ffd98a',
  lampCore: '#fff3c4',
  skinA: '#c98a5a',
  skinB: '#a96f43',
  shirtTono: '#3e6b8f',
  apron: '#d8cfc0',
  shirtRaka: '#b6452f',
  shirtSari: '#7a4a8f',
  catFur: '#e8e2d4',
  catPatch: '#8a8f9a',
  riceSack: '#cbb98a',
  brass: '#d9a441',
  paperCream: '#f3e9d2',
  inkBrown: '#2b1c10',
};

// Dialogue box geometry (bottom band above the inventory strip).
export const DIALOG = { x: 40, y: 556, w: 1200, h: 104 };

// Inventory strip geometry (very bottom band).
export const STRIP = { x: 0, y: 688, w: 1280, h: 112 };
export const SLOT = { size: 76, gap: 14, firstX: 36, y: 706 };

// HUD objective banner geometry (top-left).
export const BANNER = { x: 24, y: 18, w: 700, h: 58 };
