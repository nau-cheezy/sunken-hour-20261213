// Sunken Hour entry packager.
//
// The playable game is a single static page under game/. Judging does not
// run a server for it, so this script prepares the hand-in folder: it
// copies the page and the four screenshots into the output directory and
// asks the vendored dossier builder to describe that folder in one JSON
// file. Everything here uses only the Node 22 standard library, and the
// output is deterministic: two runs over the same commit produce the
// same bytes, which is how the entry was verified before submission.
//
// Local run:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's ceilings, restated in one place so a future edit cannot
// quietly raise a cap: four screenshots, each at most 256 KiB, a bounded
// game tree, and a text budget that shapes the dossier.
const ceilings: DossierCaps = {
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

function requireFile(relative: string): string {
  const absolute = path.join(repoRoot, relative);
  if (!fs.existsSync(absolute)) {
    throw new Error(`Sunken Hour packager: missing ${relative}`);
  }
  return absolute;
}

function copyTree(relative: string): void {
  const from = requireFile(relative);
  const to = path.join(destination, relative);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.cpSync(from, to, { recursive: true });
}

function checkScreenshots(): void {
  const folder = path.join(repoRoot, 'screenshots');
  if (!fs.existsSync(folder)) return;
  // Sorted so the check reports the same first offender on every run.
  const shots = fs
    .readdirSync(folder)
    .filter((name) => !name.startsWith('.'))
    .sort();
  if (shots.length > ceilings.screenshots.max) {
    throw new Error(
      `Sunken Hour packager: ${shots.length} screenshots, cap is ${ceilings.screenshots.max}`,
    );
  }
  for (const shot of shots) {
    const size = fs.statSync(path.join(folder, shot)).size;
    if (size > ceilings.screenshots.max_bytes) {
      throw new Error(`Sunken Hour packager: ${shot} is ${size} bytes, over the cap`);
    }
  }
}

requireFile(path.join('game', 'index.html'));
checkScreenshots();
fs.mkdirSync(destination, { recursive: true });
copyTree('game');
if (fs.existsSync(path.join(repoRoot, 'screenshots'))) {
  copyTree('screenshots');
}

try {
  const dossier = buildDossier(destination, ceilings);
  fs.writeFileSync(path.join(destination, 'dossier.json'), dossier);
  console.log(`Sunken Hour: dossier.json written (${dossier.length} bytes).`);
} catch (error) {
  if (!(error instanceof DossierError)) throw error;
  console.error(`Sunken Hour: dossier builder refused this entry: ${error.message}`);
  process.exitCode = 1;
}
