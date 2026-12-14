// EMBERLINE — make.fun entry program (Node 22, standard library only).
//
// The game is the static site under game/ (one index.html, inline CSS/JS,
// no network, keyboard + mouse): a finite turn-based tactics campaign —
// 6 named heroes, 8 enemy types, 12 maps in 3 chapters — where every tile
// a unit crosses burns for 2 turns and hurts whoever stands on it.
// This program hands it in: it copies game/ and screenshots/ into the
// output directory (/output in the grader, or $MAKEFUN_OUTPUT_DIR
// locally) and writes dossier.json with the vendored make.fun library.
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally with: node serve.ts   (then open http://localhost:8080)
// Re-running is idempotent: same inputs, byte-identical dossier.json.

import {
  chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Prepare the output directory. The directory itself is never removed or
// re-permissioned (in the grader it may be a read-only mount); only the
// entries inside it are cleared, so a re-run leaves no stale files from
// an earlier hand-in behind.
mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}

// Copy the deliverables: the game tree and its screenshots.
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Make the copies just created readable, whatever umask was inherited.
// Only paths this program created are touched, each chmod is best-effort,
// and a refusal (read-only mount, odd filesystem) is never fatal.
function makeReadable(path: string): void {
  try {
    const stats = statSync(path);
    chmodSync(path, stats.isDirectory() ? 0o755 : 0o644);
    if (stats.isDirectory()) {
      for (const entry of readdirSync(path)) makeReadable(join(path, entry));
    }
  } catch {
    // best effort only — the copies are already in place
  }
}
makeReadable(join(out, 'game'));
makeReadable(join(out, 'screenshots'));

// Caps mirror the scorer's reference limits: at most 4 screenshots of
// 256 KiB each, a bounded game/ tree, and a text budget for the dossier.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  const dossierPath = join(out, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  try { chmodSync(dossierPath, 0o644); } catch { /* best effort, as above */ }
  const shots = readdirSync(join(out, 'screenshots')).length;
  console.log(`EMBERLINE: game/, ${shots} screenshot(s) and dossier.json (${dossier.length} bytes) written to ${out}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('EMBERLINE: dossier refused — ' + err.message);
    console.error('Fix the named file/cap and re-run locally before submitting.');
    process.exitCode = 1;
  } else {
    throw err;
  }
}
