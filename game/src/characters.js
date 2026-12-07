// characters.js — the cast, drawn as flat painted figures with small idle
// motions: Pak Tono behind his counter, Bu Sari at her table, Kiko the cat
// in his three moods, and Raka, who walks where the player clicks.
// Silhouettes first: each figure reads at a glance, even shrunk on a sheet.

import { PALETTE } from './config.js';

function blink(t, offset) {
  return ((t + offset) % 3.7) < 0.13;
}

function head(ctx, x, y, r, skin, hair) {
  ctx.fillStyle = hair;
  ctx.beginPath(); ctx.arc(x, y - r * 0.34, r * 0.98, Math.PI, 0); ctx.fill();
  ctx.fillStyle = skin;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = hair;
  ctx.beginPath(); ctx.arc(x, y - r * 0.52, r * 0.92, Math.PI * 1.02, Math.PI * 1.98); ctx.fill();
}

function eyes(ctx, x, y, r, closed, look = 0) {
  ctx.fillStyle = '#241708';
  if (closed) {
    ctx.fillRect(x - r * 0.52, y - 1, r * 0.34, 2.4);
    ctx.fillRect(x + r * 0.2, y - 1, r * 0.34, 2.4);
  } else {
    ctx.beginPath(); ctx.arc(x - r * 0.34 + look, y, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + r * 0.36 + look, y, 2.6, 0, Math.PI * 2); ctx.fill();
  }
}

export function drawTono(ctx, state) {
  // Behind the counter, centre-left. Wipes a glass when idle; when the
  // player has found a clue he leans forward, listening.
  const x = 600, base = 452;
  const bob = Math.sin(state.t * 1.4) * 2;
  const lean = state.flags.clueFound && !state.flags.won ? 6 : 0;
  ctx.save();
  ctx.translate(lean, bob * 0.4);
  // Torso in a blue shirt and apron, ending at the counter top.
  ctx.fillStyle = PALETTE.shirtTono;
  ctx.beginPath();
  ctx.moveTo(x - 52, base);
  ctx.quadraticCurveTo(x - 56, 372, x - 30, 356);
  ctx.lineTo(x + 30, 356);
  ctx.quadraticCurveTo(x + 56, 372, x + 52, base);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALETTE.apron;
  ctx.beginPath();
  ctx.moveTo(x - 30, 392); ctx.lineTo(x + 30, 392); ctx.lineTo(x + 36, base); ctx.lineTo(x - 36, base);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(43,28,16,0.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - 30, 392); ctx.lineTo(x + 30, 392); ctx.stroke();
  // Arms resting on the counter; the right one polishes a glass.
  ctx.strokeStyle = PALETTE.skinA; ctx.lineWidth = 13; ctx.lineCap = 'round';
  const wipe = Math.sin(state.t * 2.2) * 7;
  ctx.beginPath(); ctx.moveTo(x - 44, 386); ctx.lineTo(x - 62, 436); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 44, 386); ctx.lineTo(x + 58 + wipe * 0.3, 434); ctx.stroke();
  ctx.fillStyle = 'rgba(220,235,240,0.55)';
  ctx.beginPath(); ctx.arc(x + 60 + wipe * 0.3, 428, 10, 0, Math.PI * 2); ctx.fill();
  // Head with grey-flecked hair and a patient moustache.
  head(ctx, x, 322 + bob, 30, PALETTE.skinA, '#4a4038');
  eyes(ctx, x, 324 + bob, 30, blink(state.t, 0.4), state.flags.hasKey ? 3 : 0);
  ctx.fillStyle = '#4a4038';
  ctx.beginPath(); ctx.ellipse(x, 340 + bob, 13, 5, 0, 0, Math.PI); ctx.fill();
  ctx.restore();
}

export function drawSari(ctx, state) {
  // Bu Sari at her little table, right foreground: purple blouse, hair in
  // a bun, a glass of teh tarik going cold while she watches the hunt.
  const tx = 985, ty = 612;
  // Table first (she sits behind it).
  ctx.fillStyle = '#54351b';
  ctx.beginPath(); ctx.ellipse(tx, ty, 86, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6b421f';
  ctx.fillRect(tx - 8, ty + 8, 16, 44);
  ctx.fillRect(tx - 52, ty + 50, 104, 8);
  // Her torso and head above the table line.
  const bob = Math.sin(state.t * 1.1 + 2) * 1.6;
  ctx.fillStyle = PALETTE.shirtSari;
  ctx.beginPath();
  ctx.moveTo(tx - 40, ty - 6);
  ctx.quadraticCurveTo(tx - 44, ty - 62, tx - 22, ty - 74);
  ctx.lineTo(tx + 22, ty - 74);
  ctx.quadraticCurveTo(tx + 44, ty - 62, tx + 40, ty - 6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PALETTE.skinB; ctx.lineWidth = 11; ctx.lineCap = 'round';
  const sip = state.flags.metSari ? Math.sin(Math.min(1, (state.t % 9) / 1.4) * Math.PI) : 0;
  ctx.beginPath(); ctx.moveTo(tx + 34, ty - 52); ctx.lineTo(tx + 52, ty - 26 - sip * 16); ctx.stroke();
  head(ctx, tx, ty - 100 + bob, 26, PALETTE.skinB, '#1f150c');
  ctx.fillStyle = '#1f150c';
  ctx.beginPath(); ctx.arc(tx + 4, ty - 128 + bob, 10, 0, Math.PI * 2); ctx.fill(); // bun
  eyes(ctx, tx, ty - 98 + bob, 26, blink(state.t, 1.7), -3);
  // The teh tarik glass, layered brown and cream.
  ctx.fillStyle = 'rgba(220,235,240,0.4)';
  ctx.beginPath();
  ctx.moveTo(tx + 44, ty - 34); ctx.lineTo(tx + 62, ty - 34); ctx.lineTo(tx + 59, ty - 6); ctx.lineTo(tx + 47, ty - 6);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a85f24';
  ctx.beginPath();
  ctx.moveTo(tx + 46, ty - 26); ctx.lineTo(tx + 60, ty - 26); ctx.lineTo(tx + 59, ty - 8); ctx.lineTo(tx + 47, ty - 8);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(tx + 46, ty - 33, 14, 6);
}

export function drawCat(ctx, state) {
  // Kiko. Asleep curled on the rice sack; awake and watching once the
  // radio jingle plays; on the floor with his krupuk once he is fed.
  const fed = state.flags.catFed;
  const awake = state.flags.radioHeard || fed;
  ctx.save();
  if (fed) {
    // On the floor beside the sack, head down at a little pile of krupuk.
    const x = 1032, y = 636;
    ctx.fillStyle = PALETTE.catFur;
    ctx.beginPath(); ctx.ellipse(x, y, 40, 20, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PALETTE.catPatch;
    ctx.beginPath(); ctx.ellipse(x - 14, y - 8, 15, 9, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PALETTE.catFur;
    ctx.beginPath(); ctx.arc(x + 34, y - 8, 15, 0, Math.PI * 2); ctx.fill();
    earPair(ctx, x + 34, y - 8, 15);
    ctx.fillStyle = '#241708';
    ctx.beginPath(); ctx.arc(x + 42, y - 6, 2.2, 0, Math.PI * 2); ctx.fill();
    // Tail curled around, tip flicking.
    ctx.strokeStyle = PALETTE.catFur; ctx.lineWidth = 8; ctx.lineCap = 'round';
    const fl = Math.sin(state.t * 3.1) * 5;
    ctx.beginPath(); ctx.moveTo(x - 38, y + 2); ctx.quadraticCurveTo(x - 58, y - 8, x - 46, y - 20 + fl); ctx.stroke();
    // The krupuk pile.
    ctx.fillStyle = '#e8b64c';
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.ellipse(x + 58 + (i % 2) * 9, y + 8 - Math.floor(i / 2) * 6, 8, 5.6, i * 0.7, 0, Math.PI * 2); ctx.fill();
    }
  } else if (awake) {
    // Sitting up on the sack, ears pricked toward the radio.
    const x = 1152, y = 520;
    ctx.fillStyle = PALETTE.catFur;
    ctx.beginPath(); ctx.ellipse(x, y - 8, 30, 24, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x, y - 40, 17, 0, Math.PI * 2); ctx.fill();
    earPair(ctx, x, y - 40, 17, true);
    ctx.fillStyle = PALETTE.catPatch;
    ctx.beginPath(); ctx.ellipse(x - 10, y - 16, 11, 8, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#241708';
    const bl = blink(state.t, 2.6);
    if (bl) { ctx.fillRect(x - 10, y - 41, 7, 2); ctx.fillRect(x + 4, y - 41, 7, 2); }
    else {
      ctx.beginPath(); ctx.arc(x - 6, y - 40, 2.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x + 7, y - 40, 2.4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = '#b0645a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 2, y - 33); ctx.lineTo(x + 2, y - 33); ctx.stroke();
    // Tail hanging off the sack edge, swaying.
    ctx.strokeStyle = PALETTE.catFur; ctx.lineWidth = 8; ctx.lineCap = 'round';
    const sw = Math.sin(state.t * 2.4) * 8;
    ctx.beginPath(); ctx.moveTo(x + 28, y - 6); ctx.quadraticCurveTo(x + 46, y + 18, x + 34 + sw, y + 40); ctx.stroke();
  } else {
    // Asleep: a curled loaf on the sack with drifting Z's.
    const x = 1152, y = 528;
    const br = Math.sin(state.t * 1.6) * 1.8;
    ctx.fillStyle = PALETTE.catFur;
    ctx.beginPath(); ctx.ellipse(x, y, 42, 19 + br * 0.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PALETTE.catPatch;
    ctx.beginPath(); ctx.ellipse(x - 12, y - 8, 16, 8, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PALETTE.catFur;
    ctx.beginPath(); ctx.arc(x + 30, y - 4, 14, 0, Math.PI * 2); ctx.fill();
    earPair(ctx, x + 30, y - 4, 14);
    ctx.strokeStyle = '#241708'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x + 22, y - 3); ctx.lineTo(x + 29, y - 3); ctx.stroke();
    ctx.strokeStyle = PALETTE.catFur; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 40, y + 4); ctx.quadraticCurveTo(x - 58, y - 6, x - 44, y - 14 + br); ctx.stroke();
    ctx.fillStyle = 'rgba(243,233,210,0.85)';
    ctx.font = 'bold 17px Georgia, serif'; ctx.textAlign = 'left';
    for (let i = 0; i < 3; i++) {
      const p = ((state.t * 0.35 + i / 3) % 1);
      ctx.globalAlpha = 0.85 * (1 - p);
      ctx.fillText('z', x + 48 + p * 20, y - 26 - p * 34);
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

function earPair(ctx, x, y, r, pricked = false) {
  ctx.fillStyle = PALETTE.catFur;
  const h = pricked ? r * 0.95 : r * 0.7;
  ctx.beginPath();
  ctx.moveTo(x - r * 0.8, y - r * 0.5); ctx.lineTo(x - r * 0.45, y - r * 0.5 - h); ctx.lineTo(x - r * 0.1, y - r * 0.62);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + r * 0.8, y - r * 0.5); ctx.lineTo(x + r * 0.45, y - r * 0.5 - h); ctx.lineTo(x + r * 0.1, y - r * 0.62);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d99a8f';
  ctx.beginPath();
  ctx.moveTo(x - r * 0.58, y - r * 0.56); ctx.lineTo(x - r * 0.44, y - r * 0.5 - h * 0.66); ctx.lineTo(x - r * 0.26, y - r * 0.6);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + r * 0.58, y - r * 0.56); ctx.lineTo(x + r * 0.44, y - r * 0.5 - h * 0.66); ctx.lineTo(x + r * 0.26, y - r * 0.6);
  ctx.closePath(); ctx.fill();
}

export function drawRaka(ctx, state) {
  // Raka: red shirt, dark trousers, a satchel. Legs scissor with the walk
  // phase; when he uses the flashlight it appears in his raised hand.
  const { x, y } = state.raka;
  const moving = state.raka.moving;
  const ph = state.raka.walkPhase;
  const legSwing = moving ? Math.sin(ph) * 15 : 0;
  const bob = moving ? Math.abs(Math.sin(ph)) * 3 : Math.sin(state.t * 1.8) * 1.2;
  const f = state.raka.face;
  ctx.save();
  ctx.translate(x, y - bob);
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.30)';
  ctx.beginPath(); ctx.ellipse(0, bob + 2, 26, 6, 0, 0, Math.PI * 2); ctx.fill();
  // Legs.
  ctx.strokeStyle = '#2e2a3a'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -52); ctx.lineTo(legSwing, -2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -52); ctx.lineTo(-legSwing, -2); ctx.stroke();
  // Torso.
  ctx.fillStyle = PALETTE.shirtRaka;
  ctx.beginPath();
  ctx.moveTo(-17, -52);
  ctx.quadraticCurveTo(-19, -102, -11, -106);
  ctx.lineTo(11, -106);
  ctx.quadraticCurveTo(19, -102, 17, -52);
  ctx.closePath(); ctx.fill();
  // Satchel strap.
  ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-12 * f, -104); ctx.lineTo(13 * f, -58); ctx.stroke();
  ctx.fillStyle = '#7a4b26';
  ctx.fillRect(f > 0 ? 8 : -24, -64, 17, 14);
  // Arms: swing while walking; the front arm raises the flashlight when lit.
  ctx.strokeStyle = PALETTE.skinA; ctx.lineWidth = 10;
  const armSwing = moving ? Math.sin(ph) * 11 : 0;
  ctx.beginPath(); ctx.moveTo(-13, -98); ctx.lineTo(-18 - armSwing * 0.6, -58 + Math.abs(armSwing) * 0.3); ctx.stroke();
  if (state.closeup === 'etalase') {
    ctx.beginPath(); ctx.moveTo(13, -98); ctx.lineTo(30 * f, -84); ctx.stroke();
    // Flashlight in hand, beam drawn by the close-up itself.
    ctx.fillStyle = '#3a3f4a';
    ctx.save(); ctx.translate(32 * f, -84); ctx.rotate(0.5 * f);
    ctx.fillRect(-4, -5, 16, 10);
    ctx.fillStyle = PALETTE.brass; ctx.fillRect(10, -6, 5, 12);
    ctx.restore();
  } else {
    ctx.beginPath(); ctx.moveTo(13, -98); ctx.lineTo(18 + armSwing * 0.6, -58 + Math.abs(armSwing) * 0.3); ctx.stroke();
  }
  // Head.
  head(ctx, 0, -126, 17, PALETTE.skinA, '#241708');
  eyes(ctx, 0, -124, 17, blink(state.t, 0.9), f * 2.5);
  ctx.restore();
}
