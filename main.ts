// Your Fridge Light Saw Everything at 3 A.M. — v2 entry.
// One line spoken by the fridge light: a concrete leftover, the excuse
// mumbled in the moment, who gets blamed by morning, and a final turn.
// Node 22, standard library only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen after a full sweep of the field (8,063 entry texts): the saturated
// angles were lasagna, tiramisu, labelled cake and cat/dog blame, while
// guacamole, its brown layer and double-dipping appeared zero times. The
// excuse is the one people actually mumble over a browned guacamole, and the
// last clause turns the blame on Marco's method: he double-dips, never spoons.
const LINE =
  "My light, 3:07 a.m.: 'just scraping the brown layer off, for everyone'—guacamole, chip loaded. Blame Marco by morning; he double-dips, never spoons.";

// The gate accepts 1–160 characters; fail loudly rather than ship a line
// that a future edit accidentally pushed over the cap.
if (LINE.length === 0 || LINE.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
