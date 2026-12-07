// puzzles.js — the interaction brain: what happens when Raka uses a place,
// a person, or an item on either. The puzzle is a chain of observations —
// Bu Sari's sighting, the flashlight's evidence, the radio's jingle, the
// cat's price — and every wrong attempt is answered with a reason.

import { startDialogue } from './dialogue.js';
import { giveItem, removeItem } from './state.js';
import {
  TONO_LINES, SARI_LINES, RADIO_LINES, LOOK_LINES, FAIL_LINES, HINTS, WIN_LINES,
} from './story.js';
import * as sfx from './audio.js';

function say(state, who, text, after) {
  startDialogue(state, [{ who, text }], after);
}

// The current hint: the last ladder rung whose prerequisite flag is set.
export function currentHint(state) {
  let hint = HINTS[0];
  for (const h of HINTS) {
    if (h.need === null || state.flags[h.need]) hint = h;
  }
  return hint.text;
}

export function useHint(state) {
  state.hintsUsed += 1;
  say(state, 'raka', currentHint(state));
}

// Entry point: Raka has arrived at the hotspot (or was already there).
export function interact(state, hotspot) {
  state.moves += 1;
  const item = state.selectedItem;
  if (item) {
    state.selectedItem = null;
    useItemOn(state, item, hotspot.id);
    return;
  }
  lookAt(state, hotspot.id);
}

function lookAt(state, id) {
  const f = state.flags;
  switch (id) {
    case 'tono': {
      state.talkedTono = (state.talkedTono || 0) + 1;
      const key = f.won ? 'won' : f.hasKey ? 'hasKey' : f.catFed ? 'catFed'
        : f.clueFound ? 'clueFound' : f.radioHeard ? 'radioHeard'
        : (f.metSari ? 'sariClue' : (state.talkedTono > 1 ? 'repeat' : 'start'));
      say(state, 'tono', TONO_LINES[key]);
      break;
    }
    case 'sari': {
      state.talkedSari = (state.talkedSari || 0) + 1;
      if (f.won) say(state, 'sari', SARI_LINES.won);
      else if (f.hasKey) say(state, 'sari', SARI_LINES.hasKey);
      else if (!f.metSari) {
        f.metSari = true;
        say(state, 'sari', SARI_LINES.first);
      } else say(state, 'sari', SARI_LINES.repeat);
      break;
    }
    case 'radio': {
      if (!state.radioOn) {
        state.radioOn = true;
        f.radioHeard = true;
        sfx.radioJingle();
        startDialogue(state, RADIO_LINES);
      } else say(state, 'raka', LOOK_LINES.radioAgain);
      break;
    }
    case 'etalase': {
      if (!f.clueFound) say(state, 'raka', LOOK_LINES.etalaseDark);
      else say(state, 'raka', LOOK_LINES.etalaseAgain);
      break;
    }
    case 'laci': say(state, 'raka', LOOK_LINES.drawer); break;
    case 'rak': say(state, 'raka', LOOK_LINES.shelf); break;
    case 'kalender': say(state, 'raka', LOOK_LINES.calendar); break;
    case 'lampu': say(state, 'raka', LOOK_LINES.lamp); break;
    case 'kucing': {
      if (f.catFed) say(state, 'raka', 'Kiko makan kerupuknya dengan khidmat. Diplomasi berhasil.');
      else if (f.radioHeard) say(state, 'raka', LOOK_LINES.sackCatAwake);
      else say(state, 'raka', LOOK_LINES.sackCatAsleep);
      break;
    }
    case 'karung': {
      if (f.catFed && !f.hasKey) return collectKey(state);
      if (f.hasKey) say(state, 'raka', LOOK_LINES.sackEmpty);
      else if (f.radioHeard) say(state, 'raka', LOOK_LINES.sackCatAwake);
      else say(state, 'raka', LOOK_LINES.sackCatAsleep);
      break;
    }
    case 'pintu': {
      if (f.hasKey) return lockUp(state);
      say(state, 'raka', LOOK_LINES.doorLocked);
      break;
    }
    default: break;
  }
}

function collectKey(state) {
  state.flags.hasKey = true;
  giveItem(state, 'kunci');
  giveItem(state, 'tutup');
  sfx.sparkle();
  say(state, 'raka', LOOK_LINES.sackAfter);
}

function lockUp(state) {
  sfx.padlock();
  startDialogue(state, WIN_LINES, () => {
    state.flags.won = true;
    state.elapsedBeforeWin = state.elapsed || 0;
    sfx.winChime();
  });
}

function useItemOn(state, item, id) {
  const f = state.flags;
  if (item === 'senter' && id === 'etalase') {
    if (!f.clueFound) {
      f.clueFound = true;
      state.closeup = 'etalase';
      sfx.clickSoft();
      return;
    }
    say(state, 'raka', LOOK_LINES.etalaseAgain);
    return;
  }
  if (item === 'krupuk' && id === 'kucing') {
    if (!f.radioHeard) { say(state, 'raka', FAIL_LINES.krupukCatAsleep); return; }
    if (f.catFed) { say(state, 'raka', 'Kiko sudah kenyang. Dan sudah pindah. Urusan selesai.'); return; }
    f.catFed = true;
    removeItem(state, 'krupuk');
    sfx.meow();
    startDialogue(state, [
      { who: 'raka', text: 'Ini kerupuknya, Kiko. Perjanjiannya: kamu makan, kamu pindah, aku ambil yang kamu sembunyikan.' },
      { who: 'tono', text: 'Hah. Diplomasi kerupuk. Berhasil juga rupanya.' },
    ]);
    return;
  }
  if (item === 'kunci' && id === 'pintu') {
    if (!f.won) return lockUp(state);
    return;
  }
  // Everything else gets a reasoned refusal.
  if (item === 'senter' && id === 'kucing') say(state, 'raka', FAIL_LINES.senterCat);
  else if (item === 'senter') say(state, 'raka', FAIL_LINES.senterElsewhere);
  else if (item === 'krupuk') say(state, 'raka', FAIL_LINES.krupukElsewhere);
  else if (item === 'kunci') say(state, 'raka', FAIL_LINES.keyElsewhere);
  else if (item === 'tutup') say(state, 'raka', 'Tutup botol ini cuma kenang-kenangan dari etalase. Kiko boleh iri.');
}

// Called by main.js when the flashlight close-up is dismissed.
export function onCloseupClosed(state) {
  say(state, 'raka', LOOK_LINES.etalaseLit);
}
