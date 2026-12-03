// The Most Honest Warning Label for Humans — make.fun entry.
//
// Writes exactly one warning label, a single line of plain text, to
// /output/entry.txt. The label is fixed and deterministic: two runs of
// this program produce byte-identical output.
//
// The label (v2 — revised):
//   "WARNING: This human will say yes to your plans, then spend the
//   whole day quietly hoping you cancel first."
// One sentence, 19 words, 105 characters — inside the gate (1-180 chars,
// at most 25 words, one line, plain text, no formatting).
//
// Revision notes: v1 said "agree to your plans", which reads stiff and
// formal for a warning label. "Say yes" is how people actually talk, and
// "quietly" names the secret shame of it — the truth everyone recognises
// is not that we decline plans, it is that we accept them and then
// privately root for them to fall through.

import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: This human will say yes to your plans, then spend the whole day quietly hoping you cancel first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");
console.log(LABEL);
