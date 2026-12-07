// art.js — paints the warung itself: night sky, the wooden stall, awning,
// shelves of goods, the glass display case, the old radio, rice sacks, the
// customer's table and the door with its padlock. Pure canvas drawing, no
// image files, so the scene is the game's own hand-painted backdrop.

import { PALETTE } from './config.js';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function drawBackground(ctx, state) {
  const t = state.t;
  // Night sky.
  const sky = ctx.createLinearGradient(0, 0, 0, 800);
  sky.addColorStop(0, PALETTE.nightTop);
  sky.addColorStop(0.55, PALETTE.nightBottom);
  sky.addColorStop(0.551, '#241a12');
  sky.addColorStop(1, '#191008');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 800);

  // Stars and a crescent moon over the roof line.
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  const stars = [[80, 40], [210, 84], [340, 30], [520, 62], [700, 26], [880, 70], [1030, 36], [1180, 88], [430, 110], [960, 120]];
  for (const [sx, sy] of stars) {
    const tw = 0.5 + 0.5 * Math.sin(t * 1.3 + sx);
    ctx.globalAlpha = 0.25 + 0.5 * tw;
    ctx.fillRect(sx, sy, 3, 3);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#f5edd2';
  ctx.beginPath(); ctx.arc(1150, 66, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PALETTE.nightTop;
  ctx.beginPath(); ctx.arc(1164, 56, 22, 0, Math.PI * 2); ctx.fill();

  drawWarungBody(ctx, state);
  drawFloor(ctx);
}

function drawWarungBody(ctx, state) {
  // Awning: striped canvas roof across the stall front, gently waving.
  const wave = Math.sin(state.t * 1.1) * 3;
  ctx.fillStyle = '#8f2f26';
  ctx.beginPath();
  ctx.moveTo(90, 148);
  ctx.lineTo(1010, 148);
  ctx.lineTo(1050, 218 + wave);
  ctx.quadraticCurveTo(560, 244 + wave, 60, 218 - wave);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8ddc4';
  for (let i = 0; i < 7; i++) {
    const x0 = 190 + i * 118;
    ctx.beginPath();
    ctx.moveTo(x0, 148);
    ctx.lineTo(x0 + 56, 148);
    ctx.lineTo(x0 + 66, 222 + wave * (i % 2 ? 1 : -0.4));
    ctx.lineTo(x0 - 12, 222 - wave * (i % 2 ? -0.4 : 1));
    ctx.closePath(); ctx.fill();
  }
  // Sign board with the warung's name, hand-lettered.
  ctx.fillStyle = '#3a2413';
  rr(ctx, 330, 78, 440, 62, 8); ctx.fill();
  ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 3; rr(ctx, 336, 84, 428, 50, 6); ctx.stroke();
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('WARUNG MAKMUR', 550, 122);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = '#cbb98a';
  ctx.fillText('kopi • mi • kerupuk • cerita', 550, 158 - 22);

  // String lights under the awning.
  for (let i = 0; i < 12; i++) {
    const lx = 110 + i * 82;
    const ly = 232 + Math.sin(i * 1.7) * 7 + Math.sin(state.t * 2 + i) * 1.5;
    const g = ctx.createRadialGradient(lx, ly, 1, lx, ly, 17);
    g.addColorStop(0, 'rgba(255,217,138,0.95)');
    g.addColorStop(1, 'rgba(255,217,138,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(lx, ly, 17, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe9b0';
    ctx.beginPath(); ctx.arc(lx, ly, 3.4, 0, Math.PI * 2); ctx.fill();
  }

  // Back wall and shelves (left of the counter).
  ctx.fillStyle = '#4a2e18';
  ctx.fillRect(120, 250, 300, 300);
  ctx.fillStyle = '#5d3a1f';
  for (let s = 0; s < 3; s++) {
    const sy = 292 + s * 84;
    ctx.fillRect(132, sy + 44, 276, 10);
    for (let j = 0; j < 6; j++) {
      const jx = 146 + j * 44;
      const cols = ['#b6452f', '#d9a441', '#3e6b8f', '#5d8a4a', '#7a4a8f', '#c9742c'];
      ctx.fillStyle = cols[(j + s) % cols.length];
      rr(ctx, jx, sy + (j % 3) * 4, 30, 42 - (j % 3) * 4, 4); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.fillRect(jx + 4, sy + 8, 8, 20);
    }
  }
  // Calendar on the wall, red circle on today.
  ctx.fillStyle = PALETTE.paperCream;
  rr(ctx, 452, 262, 64, 84, 4); ctx.fill();
  ctx.fillStyle = '#b6452f'; ctx.fillRect(452, 262, 64, 20);
  ctx.fillStyle = '#2b1c10'; ctx.font = 'bold 22px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('8', 484, 322);
  ctx.strokeStyle = '#b6452f'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(484, 312, 17, 0, Math.PI * 2); ctx.stroke();

  drawCounter(ctx, state);
  drawDisplayCase(ctx, state);
  drawRadio(ctx, state);
  drawRiceSacks(ctx, state);
  drawDoor(ctx, state);
  drawHangingLamp(ctx, state);
}

function drawCounter(ctx, state) {
  // The long wooden counter Pak Tono stands behind.
  ctx.fillStyle = PALETTE.counterWood;
  ctx.fillRect(430, 452, 470, 150);
  ctx.fillStyle = PALETTE.counterTop;
  ctx.fillRect(416, 436, 498, 24);
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  for (let i = 0; i < 5; i++) ctx.fillRect(446 + i * 92, 470, 3, 118);
  // Cash drawer with its little brass knob (where the key was last seen).
  ctx.fillStyle = '#6b421f';
  rr(ctx, 470, 486, 130, 62, 5); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2; rr(ctx, 474, 490, 122, 54, 4); ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath(); ctx.arc(535, 517, 7, 0, Math.PI * 2); ctx.fill();
  // Jars of krupuk and sweets on the counter.
  for (const [jx, col] of [[640, '#e8b64c'], [706, '#d97b8f'], [772, '#9fc46a']]) {
    ctx.fillStyle = 'rgba(220,235,240,0.35)';
    rr(ctx, jx, 372, 52, 66, 8); ctx.fill();
    ctx.fillStyle = col;
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.ellipse(jx + 12 + (k % 3) * 14, 420 - Math.floor(k / 3) * 18, 9, 7, k, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#8a8f9a'; rr(ctx, jx - 2, 362, 56, 12, 4); ctx.fill();
  }
  // A steaming mug.
  ctx.fillStyle = '#d8cfc0'; rr(ctx, 838, 404, 34, 30, 5); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2;
  const st = (state.t * 14) % 22;
  ctx.beginPath();
  ctx.moveTo(848, 400 - st * 0.4);
  ctx.quadraticCurveTo(854, 388 - st * 0.4, 850, 378 - st * 0.4);
  ctx.stroke();
}

export function drawDisplayCase(ctx, state) {
  // The glass etalase, right of the counter: snacks in rows, and (when the
  // flashlight clue is found) dusty paw prints across its shelf.
  const x = 928, y = 356;
  ctx.fillStyle = '#4a2e18';
  rr(ctx, x - 8, y - 10, 196, 196, 8); ctx.fill();
  ctx.fillStyle = 'rgba(190,220,235,0.20)';
  rr(ctx, x, y, 180, 150, 6); ctx.fill();
  const rows = [['#b6452f', '#d9a441', '#5d8a4a'], ['#3e6b8f', '#c9742c', '#7a4a8f']];
  rows.forEach((cols, r) => {
    cols.forEach((c, i) => {
      ctx.fillStyle = c;
      rr(ctx, x + 14 + i * 56, y + 16 + r * 66, 44, 52, 4); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.fillRect(x + 20 + i * 56, y + 24 + r * 66, 32, 10);
    });
  });
  ctx.fillStyle = '#6b421f';
  ctx.fillRect(x - 8, y + 150, 196, 38);
  if (state.flags.clueFound) {
    // Dusty paw prints, revealed by the flashlight.
    ctx.fillStyle = 'rgba(240,230,200,0.85)';
    const paws = [[x + 30, y + 128], [x + 62, y + 118], [x + 94, y + 130], [x + 126, y + 116]];
    for (const [px, py] of paws) {
      ctx.beginPath(); ctx.ellipse(px, py, 7, 5.4, 0.4, 0, Math.PI * 2); ctx.fill();
      for (let toe = 0; toe < 3; toe++) {
        ctx.beginPath();
        ctx.ellipse(px - 5 + toe * 5, py - 7, 2.4, 2, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // One shiny bottle cap among the packets.
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath(); ctx.arc(x + 152, y + 128, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath(); ctx.arc(x + 149, y + 125, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  // Glass shine.
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  ctx.beginPath();
  ctx.moveTo(x + 22, y + 150); ctx.lineTo(x + 84, y); ctx.lineTo(x + 118, y); ctx.lineTo(x + 56, y + 150);
  ctx.closePath(); ctx.fill();
}

function drawRadio(ctx, state) {
  // The old radio on its stool, left of the shelves. Its dial glows and
  // its speaker wobbles once it is switched on.
  const x = 218, y = 470;
  ctx.fillStyle = '#3a2413';
  ctx.fillRect(x - 46, y + 58, 92, 12);
  ctx.fillRect(x - 38, y + 70, 10, 66);
  ctx.fillRect(x + 28, y + 70, 10, 66);
  ctx.fillStyle = '#7a4b26';
  rr(ctx, x - 52, y - 38, 104, 96, 10); ctx.fill();
  ctx.fillStyle = '#2b1c10';
  ctx.beginPath(); ctx.arc(x - 18, y + 10, 24, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#96602f'; ctx.lineWidth = 3;
  const wob = state.radioOn ? Math.sin(state.t * 22) * 1.6 : 0;
  ctx.beginPath(); ctx.arc(x - 18, y + 10, 15 + wob, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(x - 18, y + 10, 8 - wob, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = state.radioOn ? '#ffb84d' : '#59462a';
  rr(ctx, x + 14, y - 22, 30, 16, 3); ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath(); ctx.arc(x + 22, y + 22, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 40, y + 22, 7, 0, Math.PI * 2); ctx.fill();
  // Antenna.
  ctx.strokeStyle = '#c9ccd4'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(x + 40, y - 36); ctx.lineTo(x + 86, y - 96); ctx.stroke();
  if (state.radioOn) {
    // Sound arcs.
    ctx.strokeStyle = 'rgba(255,217,138,0.65)';
    for (let i = 0; i < 3; i++) {
      const r = 34 + i * 13 + Math.sin(state.t * 6 - i) * 3;
      ctx.beginPath(); ctx.arc(x - 18, y + 10, r, -0.7, 0.7); ctx.stroke();
    }
  }
}

function drawRiceSacks(ctx, state) {
  // Two rice sacks in the right corner — Kiko's bed and hoard.
  const base = 640;
  ctx.fillStyle = PALETTE.riceSack;
  ctx.beginPath();
  ctx.moveTo(1096, base);
  ctx.quadraticCurveTo(1088, 540, 1130, 522);
  ctx.quadraticCurveTo(1160, 506, 1186, 524);
  ctx.quadraticCurveTo(1224, 544, 1218, base);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b7a26e';
  ctx.beginPath();
  ctx.ellipse(1156, 528, 42, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a6d1f';
  ctx.font = 'bold 17px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('BERAS', 1156, 586);
  ctx.fillStyle = '#bfae7d';
  ctx.beginPath();
  ctx.moveTo(1196, base);
  ctx.quadraticCurveTo(1192, 566, 1222, 554);
  ctx.quadraticCurveTo(1252, 542, 1266, 566);
  ctx.quadraticCurveTo(1276, 596, 1272, base);
  ctx.closePath(); ctx.fill();
  if (state.flags.catFed && !state.flags.hasKey) {
    // The key, glinting where Kiko slept — with a sparkle that pulses.
    const kx = 1150, ky = 540;
    ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(kx, ky, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(kx + 8, ky + 5); ctx.lineTo(kx + 24, ky + 18); ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(kx + 19, ky + 13); ctx.lineTo(kx + 26, ky + 8); ctx.stroke();
    const s = 0.6 + 0.4 * Math.sin(state.t * 5);
    ctx.fillStyle = `rgba(255,243,196,${s})`;
    ctx.beginPath();
    ctx.moveTo(kx - 4, ky - 22); ctx.lineTo(kx, ky - 12); ctx.lineTo(kx + 4, ky - 22); ctx.lineTo(kx, ky - 27);
    ctx.closePath(); ctx.fill();
  }
}

function drawDoor(ctx, state) {
  // The warung door on the far right with its padlock — the goal.
  ctx.fillStyle = '#3a2413';
  ctx.fillRect(60, 300, 10, 340);
  // (Door drawn at the left edge instead: a narrow storefront door.)
  ctx.fillStyle = '#54351b';
  rr(ctx, 18, 306, 104, 334, 6); ctx.fill();
  ctx.fillStyle = '#6b421f';
  rr(ctx, 32, 326, 76, 130, 4); ctx.fill();
  rr(ctx, 32, 478, 76, 130, 4); ctx.fill();
  ctx.fillStyle = 'rgba(190,220,235,0.25)';
  rr(ctx, 38, 332, 64, 118, 3); ctx.fill();
  // Hasp and padlock.
  ctx.fillStyle = '#8a8f9a';
  ctx.fillRect(96, 452, 30, 12);
  const locked = state.flags.won;
  ctx.fillStyle = locked ? '#7d828c' : '#9aa0ab';
  rr(ctx, 98, locked ? 462 : 466, 26, 34, 5); ctx.fill();
  ctx.strokeStyle = locked ? '#c9ccd4' : '#c9ccd4';
  ctx.lineWidth = 5;
  ctx.beginPath();
  if (locked) ctx.arc(111, 462, 10, Math.PI, 0);
  else ctx.arc(111, 460, 10, Math.PI * 0.9, Math.PI * 1.9);
  ctx.stroke();
  if (locked) {
    ctx.fillStyle = PALETTE.lampGlow;
    ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('TERKUNCI', 70, 530 + 96);
  }
}

function drawHangingLamp(ctx, state) {
  // The big hanging lamp over the counter, swaying almost imperceptibly.
  const sway = Math.sin(state.t * 0.9) * 6;
  const lx = 660 + sway, ly = 268;
  ctx.strokeStyle = '#241708'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(660, 148); ctx.lineTo(lx, ly - 34); ctx.stroke();
  const glow = ctx.createRadialGradient(lx, ly + 16, 8, lx, ly + 16, 210);
  glow.addColorStop(0, 'rgba(255,217,138,0.40)');
  glow.addColorStop(1, 'rgba(255,217,138,0)');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(lx, ly + 16, 210, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2b1c10';
  ctx.beginPath();
  ctx.moveTo(lx - 40, ly + 8); ctx.lineTo(lx + 40, ly + 8); ctx.lineTo(lx + 18, ly - 30); ctx.lineTo(lx - 18, ly - 30);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALETTE.lampCore;
  ctx.beginPath(); ctx.arc(lx, ly + 14, 11, 0, Math.PI * 2); ctx.fill();
}

function drawFloor(ctx) {
  // Packed-earth floor with a woven mat in front of the counter.
  ctx.fillStyle = '#241708';
  ctx.fillRect(0, 640, 1280, 48);
  ctx.fillStyle = '#31200e';
  for (let i = 0; i < 26; i++) ctx.fillRect(20 + i * 50, 652 + (i % 3) * 9, 26, 3);
  ctx.fillStyle = '#7a3b2e';
  rr(ctx, 380, 646, 560, 40, 6); ctx.fill();
  ctx.fillStyle = '#96602f';
  for (let i = 0; i < 12; i++) ctx.fillRect(392 + i * 46, 650, 22, 32);
}
