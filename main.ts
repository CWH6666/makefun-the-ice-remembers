// The Ice Remembers | Design notes
// A player has 2.2 seconds to sweep. Spending the whole allowance on a
// draw can leave the opponent a fast route straight to the button.
// Fresh tracks join the sheet only once every stone has stopped, so a
// collision cannot send a stone back into a groove made on that throw.
//
// To show what changed, the game tries the player's shot twice, once on
// the shared ice and once without grooves. Even a tiny shift can turn a
// miss into a hit. The forecast calls out that difference before release.
// Yellow tests its replies with the same rules the player sees in motion.

import * as fs from "node:fs";
import * as path from "node:path";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const limits: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993, // Reserve seven output entries for the folders, images and dossier.
  game_max_bytes: 50_331_648,
  game_path_max_bytes: 1_000,
};

const destination = path.resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
fs.mkdirSync(destination, { recursive: true });

for (const folder of ["game", "screenshots"]) {
  const source = path.join(import.meta.dirname, folder);
  fs.cpSync(source, path.join(destination, folder), { recursive: true });
}

const payload = buildDossier(destination, limits);
fs.writeFileSync(path.join(destination, "dossier.json"), payload);
