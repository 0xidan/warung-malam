// inventory.js — the inventory strip along the bottom: slots, item icons
// drawn as little painted objects, selection highlight, and the close-up
// view into the display case that the flashlight opens.

import { STRIP, SLOT, PALETTE } from './config.js';
import { itemName } from './hotspots.js';

export function slotRect(index) {
  return { x: SLOT.firstX + index * (SLOT.size + SLOT.gap), y: SLOT.y, w: SLOT.size, h: SLOT.size };
}

export function itemAtSlot(state, mx, my) {
  for (let i = 0; i < state.inventory.length; i++) {
    const r = slotRect(i);
    if (mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h) return state.inventory[i];
  }
  return null;
}

export function drawInventory(ctx, state) {
  // The wooden strip.
  ctx.fillStyle = '#1d1208';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h);
  ctx.fillStyle = '#31200e';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, 5);
  ctx.fillStyle = '#cbb98a';
  ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText('INVENTARIS', SLOT.firstX, STRIP.y + 14);
  // Hint text on the right: how combining works.
  ctx.fillStyle = 'rgba(232,221,196,0.55)';
  ctx.font = '15px Georgia, serif'; ctx.textAlign = 'right';
  ctx.fillText('klik benda, lalu klik tempatnya — atau klik langsung tempatnya', 1244, STRIP.y + 100);
  ctx.textAlign = 'left';

  state.inventory.forEach((id, i) => {
    const r = slotRect(i);
    const selected = state.selectedItem === id;
    ctx.fillStyle = selected ? 'rgba(217,164,65,0.28)' : 'rgba(255,255,255,0.06)';
    ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 9); ctx.fill();
    ctx.strokeStyle = selected ? PALETTE.brass : 'rgba(203,185,138,0.4)';
    ctx.lineWidth = selected ? 3 : 1.6;
    ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 9); ctx.stroke();
    drawItemIcon(ctx, id, r.x + r.w / 2, r.y + r.h / 2 - 6);
    ctx.fillStyle = PALETTE.paperCream;
    ctx.font = '12.5px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(itemName(id), r.x + r.w / 2, r.y + r.h - 5);
    ctx.textAlign = 'left';
  });
}

// Little painted icons, one per item id.
export function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  if (id === 'senter') {
    ctx.rotate(-0.6);
    ctx.fillStyle = '#3a3f4a'; ctx.fillRect(-20, -8, 30, 16);
    ctx.fillStyle = PALETTE.brass; ctx.fillRect(8, -10, 8, 20);
    ctx.fillStyle = PALETTE.lampCore;
    ctx.beginPath(); ctx.moveTo(16, -9); ctx.lineTo(30, -16); ctx.lineTo(30, 16); ctx.lineTo(16, 9); ctx.closePath();
    ctx.globalAlpha = 0.5; ctx.fill(); ctx.globalAlpha = 1;
  } else if (id === 'krupuk') {
    ctx.fillStyle = '#d9483b';
    ctx.beginPath(); ctx.roundRect(-19, -24, 38, 48, 6); ctx.fill();
    ctx.fillStyle = '#f3e9d2';
    ctx.beginPath(); ctx.roundRect(-19, -10, 38, 20, 3); ctx.fill();
    ctx.fillStyle = '#b6452f';
    ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('KERUPUK', 0, 3);
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath(); ctx.ellipse(0, -17, 9, 5.6, 0.3, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'kunci') {
    ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(-8, -6, 11, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-1, 1); ctx.lineTo(20, 20); ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(13, 13); ctx.lineTo(21, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(18, 18); ctx.lineTo(26, 12); ctx.stroke();
  } else if (id === 'tutup') {
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#b9822e';
    ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath(); ctx.arc(-4, -5, 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

// The flashlight close-up: inside the display case, a circle of light in
// the dark, paw prints and one shiny bottle cap among the snack packets.
export function drawEtalaseCloseup(ctx, state) {
  if (state.closeup !== 'etalase') return;
  ctx.fillStyle = 'rgba(8,6,14,0.88)';
  ctx.fillRect(0, 0, 1280, 688);
  const cx = 640, cy = 330;
  // Shelf boards.
  ctx.fillStyle = '#241708';
  ctx.beginPath(); ctx.roundRect(cx - 330, cy - 190, 660, 380, 14); ctx.fill();
  // Snack packets in shadow.
  const packs = ['#5d2320', '#6b5316', '#274a63', '#3c5a2e', '#54355e', '#6e4520'];
  packs.forEach((c, i) => {
    const px = cx - 280 + (i % 3) * 190, py = cy - 150 + Math.floor(i / 3) * 170;
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.roundRect(px, py, 130, 130, 8); ctx.fill();
  });
  // The flashlight beam follows the mouse.
  const mx = state.mouse.x || cx, my = state.mouse.y || cy;
  const beam = ctx.createRadialGradient(mx, my, 10, mx, my, 190);
  beam.addColorStop(0, 'rgba(255,243,196,0.34)');
  beam.addColorStop(0.7, 'rgba(255,243,196,0.13)');
  beam.addColorStop(1, 'rgba(255,243,196,0)');
  ctx.fillStyle = beam;
  ctx.fillRect(0, 0, 1280, 688);
  // Under the light near the beam centre the details show: paw prints
  // marching across the middle shelf and the shiny cap.
  ctx.save();
  ctx.beginPath(); ctx.arc(mx, my, 170, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = 'rgba(240,230,200,0.95)';
  const paws = [[cx - 140, cy + 66], [cx - 88, cy + 50], [cx - 36, cy + 68], [cx + 12, cy + 52], [cx + 60, cy + 68]];
  for (const [px, py] of paws) {
    ctx.beginPath(); ctx.ellipse(px, py, 11, 8.4, 0.4, 0, Math.PI * 2); ctx.fill();
    for (let toe = 0; toe < 3; toe++) {
      ctx.beginPath(); ctx.ellipse(px - 8 + toe * 8, py - 11, 3.6, 3, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath(); ctx.arc(cx + 118, cy + 58, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath(); ctx.arc(cx + 112, cy + 52, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // Caption.
  ctx.fillStyle = PALETTE.paperCream;
  ctx.font = 'italic 20px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('Di dalam etalase: jejak kaki berdebu dan satu tutup botol berkilau.', cx, cy + 248);
  ctx.font = '15px Georgia, serif'; ctx.fillStyle = 'rgba(232,221,196,0.7)';
  ctx.fillText('klik di mana saja untuk menutup', cx, cy + 278);
  ctx.textAlign = 'left';
}
