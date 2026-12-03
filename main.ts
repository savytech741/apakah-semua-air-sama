// Apakah semua air sama? — one-line answer entry for make.fun
// Writes the line to stdout and to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to ./entry.txt locally), as the program/v1 harness requires.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tidak \u2014 air putih menyegarkan, air mata mengingatkan, dan air muka menentukan nasibmu.";

// The gate requires 1-140 characters of UTF-8 text, one line.
// The joke turns on one word, "air": plain water refreshes, tears remind,
// and "air muka" (one's face/countenance) decides your fate — same word,
// three very different waters.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`line must be 1-140 chars on one line, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
process.stdout.write(LINE + "\n");
