// cursor.js — the custom cursor: a small icon that says what will answer
// back (an eye to look, a hand to use, a speech bubble to talk) and a pill
// naming the action, plus the soft glow that outlines a hovered hotspot.

import { PALETTE } from './config.js';
import { cursorText } from './hotspots.js';

export function drawHotspotGlow(ctx, state) {
  const h = state.hoverHotspot;
  if (!h || state.dialogue || state.closeup || state.flags.won) return;
  const pulse = 0.35 + 0.2 * Math.sin(state.t * 4);
  ctx.strokeStyle = `rgba(255,217,138,${pulse})`;
  ctx.lineWidth = 2.5;
  ctx.setLineDash([8, 6]);
  ctx.beginPath(); ctx.roundRect(h.x, h.y, h.w, h.h, 10); ctx.stroke();
  ctx.setLineDash([]);
}

export function drawCursor(ctx, state) {
  if (!state.mouse.inside || state.flags.won) return;
  const { x, y } = state.mouse;
  const kind = state.closeup ? 'eye' : (state.hoverHotspot ? state.hoverHotspot.cursor : 'walk');
  ctx.save();
  ctx.translate(x, y);
  // A warm dot at the exact point.
  ctx.fillStyle = PALETTE.lampCore;
  ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(20,14,8,0.85)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.stroke();
  ctx.translate(12, 12);
  if (kind === 'eye') {
    ctx.fillStyle = 'rgba(20,14,8,0.85)';
    ctx.beginPath(); ctx.ellipse(0, 0, 11, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PALETTE.lampGlow;
    ctx.beginPath(); ctx.arc(0, 0, 3.6, 0, Math.PI * 2); ctx.fill();
  } else if (kind === 'hand') {
    ctx.fillStyle = PALETTE.skinA;
    ctx.strokeStyle = 'rgba(20,14,8,0.8)';
    ctx.beginPath();
    ctx.moveTo(-3, 10); ctx.lineTo(-3, -2); ctx.quadraticCurveTo(-3, -8, 0.5, -8);
    ctx.lineTo(0.5, -3); ctx.lineTo(3, -9); ctx.quadraticCurveTo(6, -9.6, 6, -4);
    ctx.lineTo(6, -2); ctx.quadraticCurveTo(10, -3, 10, 2); ctx.lineTo(9, 9);
    ctx.quadraticCurveTo(8, 12, 3, 12); ctx.lineTo(-1, 12); ctx.quadraticCurveTo(-4, 12, -3, 10);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (kind === 'talk') {
    ctx.fillStyle = 'rgba(20,14,8,0.85)';
    ctx.beginPath(); ctx.roundRect(-10, -8, 20, 14, 5); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-4, 6); ctx.lineTo(-7, 12); ctx.lineTo(2, 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = PALETTE.lampGlow;
    for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.arc(i * 5.5, -1, 1.7, 0, Math.PI * 2); ctx.fill(); }
  } else {
    // Walking boots for plain floor.
    ctx.fillStyle = 'rgba(20,14,8,0.7)';
    ctx.beginPath(); ctx.ellipse(-3, 2, 5.5, 3.4, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(5, -4, 5.5, 3.4, -0.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  // The action pill, above the cursor, naming what a click will do.
  const text = state.closeup ? '' : cursorText(state, state.hoverHotspot);
  if (text) {
    ctx.font = 'bold 16.5px Georgia, serif';
    const w = ctx.measureText(text).width + 24;
    let px = Math.min(Math.max(x - w / 2, 8), 1280 - w - 8);
    let py = Math.max(y - 52, 8);
    ctx.fillStyle = 'rgba(16,12,8,0.92)';
    ctx.beginPath(); ctx.roundRect(px, py, w, 30, 8); ctx.fill();
    ctx.strokeStyle = 'rgba(217,164,65,0.7)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(px, py, w, 30, 8); ctx.stroke();
    ctx.fillStyle = PALETTE.paperCream;
    ctx.textAlign = 'center';
    ctx.fillText(text, px + w / 2, py + 20);
    ctx.textAlign = 'left';
  }
}
