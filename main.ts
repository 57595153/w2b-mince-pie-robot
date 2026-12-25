import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "At 07:05 on Christmas morning my smoke sensor flagged the last mince pie steaming on Nan's plate, so I contained the fire; the icing sugar on my grille is ash.";

if (!EXCUSE.trim() || EXCUSE.includes("\n") || EXCUSE.includes("\r") || [...EXCUSE].length > 160) {
  throw new Error(`Invalid entry text (length=${[...EXCUSE].length})`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
