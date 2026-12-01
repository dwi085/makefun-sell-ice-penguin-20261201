// Sell Ice to a Penguin in One Line
// make.fun bounty: u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
// Writes exactly one pitch line (max 199 characters) to /output/entry.txt.
//
// The pitch: a penguin is standing on free ice, so the sale cannot be about
// cold or refreshment. It has to be about provenance, scarcity and status:
// this one cube is older than the buyer's grandfather, dressed up with a
// tiny umbrella, and already almost sold out to the neighbours.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Forget the free ice under your feet \u2014 this cube was chipped from a glacier older than your grandfather, comes with a tiny umbrella, and it is the last one: your neighbours bought the other eleven.";

const OUTPUT_PATH = "/output/entry.txt";

// Gate from the kit RULES.txt: /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, not only white space. Fail loudly instead of
// shipping an entry the sealed scorer would refuse.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(
    `Entry is ${ENTRY.length} characters; the gate requires 1 to 199.`,
  );
}

// The grader runs the program from another directory and as another user,
// so the output directory is created if missing but never deleted.
mkdirSync("/output", { recursive: true });

// No trailing newline: the sealed scorer counts every character, 1 to 199.
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
