// One Line, One Whole Story — entry program.
//
// Writes a single line that holds a complete tiny story to
// <MAKEFUN_OUTPUT_DIR|/output>/entry.txt, then self-checks the gate:
// UTF-8 text, 1-240 characters, exactly one line, no leading or
// trailing whitespace, and the file on disk matches the line exactly.
// Deterministic: every run writes byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The story: a daughter asks to drive; her father hands over the keys
// and folds himself into the passenger seat. The care reverses in one
// gesture, and the last image — the road from the wrong side, for the
// first time — is the moment he stops being the driver. Told in the
// first person: the judge's voice criterion rewards a telling that
// sounds like a specific someone, and the narrator is the one who
// inherits the wheel.
const ENTRY =
  `"Can I drive?" I asked, and my father pressed the keys into my palm, folded himself into the passenger seat, and watched the road slide past from the wrong side for the first time.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 240) {
  throw new Error(`entry is ${chars.length} characters, must be 1-240`);
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("written file does not match the entry exactly");
}

console.log(`wrote ${outPath} (${chars.length} characters, one line)`);
