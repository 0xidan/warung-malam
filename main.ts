// main.ts — hand-in program for WARUNG MALAM — Kunci yang Hilang.
// Copies the game and its screenshots into the output directory and writes
// the dossier the judge reads, using the kit's own library so the bytes
// match what the grader rebuilds. Runs identically on every run: the copy
// walks files in sorted order and the dossier is canonical JSON.

import { cpSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The caps the bounty's scorer holds the dossier to (from the kit RULES).
const CAPS = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

function main(): void {
  // Clean only what this program manages inside the output directory —
  // never the directory itself: in the grader /output is a mount point,
  // and removing it fails with EBUSY before any work happens.
  for (const name of ['game', 'screenshots', 'dossier.json']) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  mkdirSync(outDir, { recursive: true });

  // The whole game, exactly as it sits in the repository.
  cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });

  // The screenshots, in name order (the first by name is the cover).
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

  const dossier = buildDossier(outDir, CAPS);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
}

main();
