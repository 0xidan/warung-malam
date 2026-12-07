// shots.js — staged scenes for the entry's screenshots, reached through
// ?shot=<name>. Each one sets the state a real player would be in at that
// moment of the hunt, so the screenshots are honest renders of the game.

import { startDialogue } from './dialogue.js';
import { HOTSPOTS } from './hotspots.js';
import { TONO_LINES } from './story.js';

function hotspot(id) {
  return HOTSPOTS.find((h) => h.id === id);
}

function fullLine(state, who, text) {
  startDialogue(state, [{ who, text }]);
  state.charsShown = text.length;
}

export function applyShot(state, name) {
  state.t = 2.4;
  if (name === 'cover' || name === 'start') {
    // The opening moment: Pak Tono mid-plea, the whole warung on show,
    // the cursor resting on the display case.
    state.raka.x = 716;
    state.raka.face = -1;
    fullLine(state, 'tono', TONO_LINES.start);
    state.mouse = { x: 1018, y: 438, inside: true };
    state.hoverHotspot = hotspot('etalase');
  } else if (name === 'etalase') {
    // The flashlight inside the display case: paw prints and the cap.
    state.flags.clueFound = true;
    state.flags.metSari = true;
    state.closeup = 'etalase';
    state.selectedItem = 'senter';
    state.raka.x = 1006;
    state.raka.face = 1;
    state.mouse = { x: 640, y: 390, inside: true };
  } else if (name === 'kucing') {
    // The trade: Kiko awake, the krupuk selected, the cursor on the cat.
    state.flags.metSari = true;
    state.flags.clueFound = true;
    state.flags.radioHeard = true;
    state.radioOn = true;
    state.selectedItem = 'krupuk';
    state.raka.x = 1052;
    state.raka.face = 1;
    fullLine(state, 'raka', 'Ini kerupuknya, Kiko. Perjanjiannya: kamu makan, kamu pindah, aku ambil yang kamu sembunyikan.');
    state.mouse = { x: 1150, y: 478, inside: true };
    state.hoverHotspot = hotspot('kucing');
  } else if (name === 'menang' || name === 'end') {
    // The padlock shut, the night saved, the stats on the card.
    state.flags.metSari = true;
    state.flags.clueFound = true;
    state.flags.radioHeard = true;
    state.radioOn = true;
    state.flags.catFed = true;
    state.flags.hasKey = true;
    state.flags.won = true;
    state.inventory = ['senter', 'kunci', 'tutup'];
    state.elapsedBeforeWin = 187;
    state.moves = 23;
    state.hintsUsed = 1;
    state.raka.x = 240;
    state.raka.face = -1;
  }
}
