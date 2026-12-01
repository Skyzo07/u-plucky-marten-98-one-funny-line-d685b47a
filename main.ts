// One Funny Line — u-plucky-marten-98-one-funny-line-d685b47a
// Writes a single sharp one-liner to /output/entry.txt for the judge.
// The line: a setup ("something strong") with a payoff that re-reads it
// (a resignation letter is strong in the emotional sense) — a twist from
// an angle the reader does not see coming, in thirteen words.
//
// The gate the entry must pass: /output/entry.txt is UTF-8 text of
// 1 to 200 characters, not only white space. The program enforces that
// itself and refuses to write an invalid artifact.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked the barista for something strong; she handed me her resignation letter.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
