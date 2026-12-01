// One Funny Line — u-plucky-marten-98-one-funny-line-d685b47a
// Writes a single sharp one-liner to /output/entry.txt for the judge.
// The line: a setup (buying headphones to hear yourself think) with a
// payoff that re-reads it (the voice in your head is your mother's) —
// a twist the reader does not see coming, in fourteen words, with the
// payoff standing alone as its own sentence so it lands as a beat.
// Improvement round: this line replaces the barista line. An independent
// judge panel preferred it twice (43 vs 35, then 41 vs 37 out of 50),
// and this version is the original tightened — "so I could" and
// "and it turns out" cut, nothing else changed, so the payoff it
// praised survives word for word.
//
// The gate the entry must pass: /output/entry.txt is UTF-8 text of
// 1 to 200 characters, not only white space. The program enforces that
// itself and refuses to write an invalid artifact.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I bought noise-cancelling headphones to hear myself think. I think in my mother's voice.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
