// One Word for the Boss — make.fun entry
// Writes exactly one word describing the boss to /output/entry.txt.
// The word: "Ghost" — the boss who is never in the room, never answers,
// yet somehow sees everything. It lands on its own: funny, true, and
// it travels — every workplace has one.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Ghost";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 30
// characters, not only white space, exactly one word, no spaces.
if (!/^[^\s]{1,30}$/.test(WORD)) {
  throw new Error("entry must be exactly one word of 1-30 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(WORD);
