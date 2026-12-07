// audio.js — every sound is synthesised with WebAudio at play time:
// night crickets, radio static and its kerupuk jingle, a meow, a crunch,
// the padlock's clunk and the little win chime. No audio files, no network.

let ctx = null;
let cricketTimer = null;

export function ensureAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  startCrickets();
}

function tone(freq, t0, dur, type = 'sine', gain = 0.08, slideTo = null) {
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, ctx.currentTime + t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + t0 + dur);
  g.gain.setValueAtTime(0, ctx.currentTime + t0);
  g.gain.linearRampToValueAtTime(gain, ctx.currentTime + t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t0 + dur);
  o.connect(g).connect(ctx.destination);
  o.start(ctx.currentTime + t0);
  o.stop(ctx.currentTime + t0 + dur + 0.05);
}

function noise(t0, dur, gain = 0.05, freq = 1800) {
  if (!ctx) return;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass'; filter.frequency.value = freq; filter.Q.value = 0.8;
  const g = ctx.createGain();
  g.gain.setValueAtTime(gain, ctx.currentTime + t0);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t0 + dur);
  src.connect(filter).connect(g).connect(ctx.destination);
  src.start(ctx.currentTime + t0);
}

function startCrickets() {
  // A quiet, irregular chirp every couple of seconds — the warung's night.
  const chirp = () => {
    if (!ctx) return;
    const base = 4200 + Math.random() * 600;
    for (let i = 0; i < 3; i++) tone(base, i * 0.09, 0.05, 'sine', 0.012);
    cricketTimer = setTimeout(chirp, 1400 + Math.random() * 2600);
  };
  cricketTimer = setTimeout(chirp, 600);
}

export function clickSoft() {
  tone(660, 0, 0.06, 'triangle', 0.05);
}

export function radioJingle() {
  if (!ctx) return;
  noise(0, 0.5, 0.06, 1200); // static wash as the dial turns
  // The kerupuk jingle: a bright little five-note tune, twice.
  const notes = [523, 659, 784, 659, 880];
  notes.forEach((n, i) => tone(n, 0.45 + i * 0.16, 0.15, 'square', 0.028));
  notes.forEach((n, i) => tone(n * 1.0, 1.35 + i * 0.16, 0.15, 'square', 0.022));
  setTimeout(crunch, 2400); // Kiko, somewhere, hears a packet open
}

export function crunch() {
  noise(0, 0.07, 0.07, 2600);
  noise(0.12, 0.06, 0.06, 2200);
  noise(0.26, 0.08, 0.05, 2800);
}

export function meow() {
  tone(620, 0, 0.34, 'sawtooth', 0.035, 380);
  tone(930, 0.02, 0.3, 'sine', 0.03, 560);
  setTimeout(crunch, 420);
}

export function sparkle() {
  [1320, 1760, 2210].forEach((n, i) => tone(n, i * 0.07, 0.12, 'sine', 0.045));
}

export function padlock() {
  noise(0, 0.05, 0.1, 900);
  tone(180, 0.02, 0.12, 'square', 0.06, 90);
  noise(0.14, 0.04, 0.08, 1400);
}

export function winChime() {
  [523, 659, 784, 1047].forEach((n, i) => tone(n, i * 0.13, 0.3, 'triangle', 0.06));
}
