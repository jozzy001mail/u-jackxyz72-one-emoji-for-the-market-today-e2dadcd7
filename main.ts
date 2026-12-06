// One Emoji for the Market Today
// Competition: u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
//
// Writes exactly one emoji — the sharpest read on the market today —
// to /output/entry.txt (or $OUTPUT_PATH). No words, no other characters.
// Gate: UTF-8 text, 1-280 characters, not whitespace-only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Entry: the market today is a rollercoaster — up, down, screaming,
// and nobody gets off where they got on.
const ENTRY = "🎢";

// Gate guard: exactly one emoji, no words, no other characters.
// A single code point that is not a letter, digit, space or punctuation.
const points = [...ENTRY];
if (
  points.length !== 1 ||
  /[\p{L}\p{N}\p{P}\s]/u.test(points[0])
) {
  throw new Error(
    `Entry must be exactly one emoji (got ${points.length} code point(s): ${JSON.stringify(ENTRY)})`,
  );
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} char(s) to ${outPath}`);
