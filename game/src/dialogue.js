// dialogue.js — the dialogue band: who is speaking, their line typed out
// letter by letter, and a blinking prompt to continue. Also draws the
// objective banner and the win overlay, which share its voice.

import { DIALOG, BANNER, PALETTE } from './config.js';
import { TITLE, SUBTITLE, OBJECTIVE, WIN_TITLE, WIN_SUB } from './story.js';

const SPEAKERS = {
  tono: { name: 'Pak Tono', color: '#8fc3e8' },
  raka: { name: 'Raka', color: '#f0a08a' },
  sari: { name: 'Bu Sari', color: '#d9a8e8' },
  radio: { name: 'Radio', color: '#ffd98a' },
  kunci: { name: 'Gembok', color: '#c9ccd4' },
};

export function startDialogue(state, lines, after = null) {
  state.dialogue = { lines, after };
  state.dialogueIndex = 0;
  state.charsShown = 0;
}

// Advance: complete the line if it is still typing, else move on.
// Returns true while a dialogue is (still) open.
export function advanceDialogue(state) {
  const d = state.dialogue;
  if (!d) return false;
  const line = d.lines[state.dialogueIndex];
  if (state.charsShown < line.text.length) {
    state.charsShown = line.text.length;
    return true;
  }
  state.dialogueIndex += 1;
  state.charsShown = 0;
  if (state.dialogueIndex >= d.lines.length) {
    state.dialogue = null;
    if (d.after) d.after();
    return false;
  }
  return true;
}

export function dialogueOpen(state) {
  return state.dialogue !== null;
}

export function drawDialogue(ctx, state) {
  const d = state.dialogue;
  if (!d) return;
  const line = d.lines[state.dialogueIndex];
  const sp = SPEAKERS[line.who] || SPEAKERS.raka;
  const { x, y, w, h } = DIALOG;
  ctx.fillStyle = 'rgba(16,12,8,0.92)';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(217,164,65,0.75)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.stroke();
  // Speaker chip.
  ctx.fillStyle = sp.color;
  ctx.font = 'bold 19px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText(sp.name, x + 22, y + 32);
  ctx.fillStyle = '#57452c';
  ctx.fillRect(x + 22, y + 42, ctx.measureText(sp.name).width + 4, 2);
  // The line, wrapped, typed.
  ctx.fillStyle = PALETTE.paperCream;
  ctx.font = '21px Georgia, serif';
  const shown = line.text.slice(0, Math.floor(state.charsShown));
  wrapText(ctx, shown, x + 22, y + 72, w - 60, 26, 2);
  // Continue prompt.
  if (state.charsShown >= line.text.length) {
    const pulse = 0.5 + 0.5 * Math.sin(state.t * 5);
    ctx.fillStyle = `rgba(255,217,138,${0.45 + pulse * 0.5})`;
    ctx.font = '15px Georgia, serif'; ctx.textAlign = 'right';
    ctx.fillText('klik untuk lanjut ▾', x + w - 20, y + h - 12);
    ctx.textAlign = 'left';
  }
}

export function wrapText(ctx, text, x, y, maxW, lineH, maxLines) {
  const words = text.split(' ');
  let line = '', ly = y, lines = 0;
  for (const word of words) {
    const trial = line ? line + ' ' + word : word;
    if (ctx.measureText(trial).width > maxW && line) {
      ctx.fillText(line, x, ly);
      ly += lineH; lines += 1;
      if (lines >= maxLines) return;
      line = word;
    } else line = trial;
  }
  if (line) ctx.fillText(line, x, ly);
}

export function drawBanner(ctx, state) {
  if (state.flags.won) return;
  const { x, y, w, h } = BANNER;
  ctx.fillStyle = 'rgba(16,12,8,0.78)';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
  ctx.strokeStyle = 'rgba(217,164,65,0.5)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.stroke();
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.font = 'bold 21px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText(`${TITLE} — ${SUBTITLE}`, x + 16, y + 26);
  ctx.fillStyle = '#e8ddc4';
  ctx.font = '16.5px Georgia, serif';
  ctx.fillText(OBJECTIVE, x + 16, y + 49);
  // Hint button, right side of the banner.
  const hb = hintButtonRect();
  ctx.fillStyle = state.hintsHover ? 'rgba(217,164,65,0.85)' : 'rgba(217,164,65,0.55)';
  ctx.beginPath(); ctx.roundRect(hb.x, hb.y, hb.w, hb.h, 8); ctx.fill();
  ctx.fillStyle = '#241708';
  ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('? Petunjuk', hb.x + hb.w / 2, hb.y + 21);
  ctx.textAlign = 'left';
}

export function hintButtonRect() {
  return { x: BANNER.x + BANNER.w - 116, y: BANNER.y + 13, w: 100, h: 32 };
}

export function drawWin(ctx, state) {
  if (!state.flags.won) return;
  ctx.fillStyle = 'rgba(10,8,20,0.55)';
  ctx.fillRect(0, 0, 1280, 800);
  const cx = 640, cy = 330;
  ctx.fillStyle = 'rgba(20,14,8,0.95)';
  ctx.beginPath(); ctx.roundRect(cx - 300, cy - 150, 600, 300, 18); ctx.fill();
  ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(cx - 300, cy - 150, 600, 300, 18); ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.font = 'bold 52px Georgia, serif';
  ctx.fillText(WIN_TITLE, cx, cy - 62);
  ctx.fillStyle = PALETTE.paperCream;
  ctx.font = 'italic 25px Georgia, serif';
  ctx.fillText(WIN_SUB, cx, cy - 22);
  // A big shut padlock.
  ctx.fillStyle = '#7d828c';
  ctx.beginPath(); ctx.roundRect(cx - 27, cy + 8, 54, 66, 9); ctx.fill();
  ctx.strokeStyle = '#c9ccd4'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(cx, cy + 8, 21, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = '#241708';
  ctx.beginPath(); ctx.arc(cx, cy + 36, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(cx - 3, cy + 40, 6, 16);
  // Stats line.
  const mins = Math.floor(state.elapsedBeforeWin / 60);
  const secs = Math.floor(state.elapsedBeforeWin % 60);
  ctx.fillStyle = '#cbb98a';
  ctx.font = '19px Georgia, serif';
  ctx.fillText(`Waktu: ${mins}:${String(secs).padStart(2, '0')}  •  Langkah: ${state.moves}  •  Petunjuk: ${state.hintsUsed}`, cx, cy + 116);
  ctx.textAlign = 'left';
}
