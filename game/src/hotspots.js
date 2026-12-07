// hotspots.js — every clickable place in the warung, with the label the
// cursor shows, the verb it implies and the floor point Raka walks to
// before the action runs. Order matters: earlier entries win overlaps.

export const HOTSPOTS = [
  { id: 'tono',    label: 'Pak Tono',      verb: 'Bicara dengan', x: 540, y: 300, w: 130, h: 155, walkTo: 600, cursor: 'talk' },
  { id: 'kucing',  label: 'Kiko, si kucing', verb: 'Lihat',       x: 1096, y: 436, w: 128, h: 96, walkTo: 1052, cursor: 'eye' },
  { id: 'karung',  label: 'Karung beras',  verb: 'Periksa',       x: 1090, y: 512, w: 186, h: 132, walkTo: 1052, cursor: 'hand' },
  { id: 'etalase', label: 'Etalase kaca',  verb: 'Periksa',       x: 920, y: 346, w: 196, h: 200, walkTo: 1006, cursor: 'eye' },
  { id: 'sari',    label: 'Bu Sari',       verb: 'Bicara dengan', x: 908, y: 492, w: 168, h: 158, walkTo: 918, cursor: 'talk' },
  { id: 'laci',    label: 'Laci kasir',    verb: 'Periksa',       x: 462, y: 480, w: 146, h: 76, walkTo: 535, cursor: 'hand' },
  { id: 'radio',   label: 'Radio tua',     verb: 'Nyalakan',      x: 158, y: 420, w: 122, h: 150, walkTo: 292, cursor: 'hand' },
  { id: 'rak',     label: 'Rak kayu',      verb: 'Lihat',         x: 126, y: 258, w: 288, h: 190, walkTo: 300, cursor: 'eye' },
  { id: 'kalender', label: 'Kalender',     verb: 'Baca',          x: 446, y: 256, w: 76, h: 96, walkTo: 470, cursor: 'eye' },
  { id: 'lampu',   label: 'Lampu gantung', verb: 'Lihat',         x: 596, y: 224, w: 136, h: 74, walkTo: 660, cursor: 'eye' },
  { id: 'pintu',   label: 'Pintu & gembok', verb: 'Periksa',      x: 12, y: 300, w: 124, h: 344, walkTo: 178, cursor: 'hand' },
];

export function hotspotAt(state, mx, my) {
  // The door's verb changes once the key is in hand; keep the data honest.
  for (const h of HOTSPOTS) {
    if (mx >= h.x && mx <= h.x + h.w && my >= h.y && my <= h.y + h.h) return h;
  }
  return null;
}

// The label line the cursor pill shows, honouring a selected inventory item.
export function cursorText(state, hotspot) {
  if (!hotspot) return state.selectedItem ? `Pakai ${itemName(state.selectedItem)} pada...` : '';
  if (state.selectedItem) return `Pakai ${itemName(state.selectedItem)} pada ${hotspot.label}`;
  let verb = hotspot.verb;
  if (hotspot.id === 'radio' && state.radioOn) verb = 'Dengarkan';
  if (hotspot.id === 'pintu' && state.flags.hasKey && !state.flags.won) verb = 'Kunci dengan';
  if (hotspot.id === 'kucing' && state.flags.catFed) verb = 'Lihat';
  return `${verb} ${hotspot.label}`;
}

export function itemName(id) {
  return { senter: 'Senter', krupuk: 'Kerupuk', kunci: 'Kunci gembok', tutup: 'Tutup botol' }[id] || id;
}
