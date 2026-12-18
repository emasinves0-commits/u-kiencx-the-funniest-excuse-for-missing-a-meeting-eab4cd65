// The Funniest Excuse for Missing a Meeting (make.fun)
// Writes one excuse sentence to /output/entry.txt.
// Gate: UTF-8 text, 1-150 characters. Judge form: one English
// sentence of at most 20 words, sayable to a boss.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry, your calendar invite landed in Promotions, between a mattress sale and my destiny.";

const MAX_CHARS = 150;
const MAX_WORDS = 20;
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;

if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`entry is ${chars} chars, outside the 1-${MAX_CHARS} gate`);
}
if (words > MAX_WORDS) {
  throw new Error(`entry is ${words} words, over the ${MAX_WORDS}-word form`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must stay a single line");
}
// One sentence only: a single terminal full stop, at the very end.
const sentenceEnds = ENTRY.match(/[.!?]/g) ?? [];
if (sentenceEnds.length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a full stop");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
console.log(`wrote ${chars} chars, ${words} words to ${OUT_FILE}`);
