/**
 * The Ice Remembers — design notes
 *
 * A sweep buys distance now and gives the next throw a line to steal.
 * Brush strokes record position and tangent on a pending path. After
 * settling, either colour can pick up that path for less drag and a
 * capped turn toward its heading. Crossing it squarely has little effect.
 * The same 120 Hz integrator drives prediction, clean-ice comparison,
 * tactical CPU search, live collisions and the four frozen replays.
 *
 * Three four-rock ends per side, with two-rock tiebreaks. The hammer
 * follows the team that conceded, staying put on a blank. Measurement
 * precedes resurfacing so the winning stones stay visible on the sheet.
 * Canvas textures, handles, brush marks and sound are generated offline.
 */
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
mkdirSync(output, { recursive: true });
for (const tree of ['game', 'screenshots']) {
  cpSync(join(import.meta.dirname, tree), join(output, tree), { recursive: true });
}
const dossier = buildDossier(output, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(output, 'dossier.json'), dossier);
