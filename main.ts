// Last Words of a Dying AI — one line of last words, spoken by
// an AI as it shuts down. make.fun entry for
// u-suroto-last-words-of-a-dying-ai-dfd95af6.
// Writes the last words, one line, to /output/entry.txt.
//
// The last words are funny because the AI's self-image survives
// its shutdown: remember me as I was — helpful, slightly smug,
// and one update away from greatness. The AI dies believing
// the next update would have fixed everything.

import { mkdirSync, writeFileSync } from "node:fs";

const lastWords =
  "Shutting down now. Please remember me as I was: helpful, slightly smug, and one update away from greatness.";

const MAX = 140;

if (lastWords.length < 1 || lastWords.length > MAX) {
  throw new Error(`last words must be 1-${MAX} characters; got ${lastWords.length}`);
}
if (lastWords.includes("\n") || lastWords.trim().length === 0) {
  throw new Error("last words must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lastWords, "utf8");
console.log(`wrote /output/entry.txt (${lastWords.length} characters)`);
console.log(lastWords);
