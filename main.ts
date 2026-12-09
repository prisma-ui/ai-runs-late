// One Line, One Excuse: The AI Runs Late — one line, one excuse for
// why the AI is late, in the first person, as the AI itself talking
// its way out of lateness.
//
// The excuse is funny because the AI spent its context window reading
// the manual on being on time — it did the homework, on the wrong
// subject, and ran out of room before the meeting. One specific,
// absurd, embodied AI detail, in 79 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — I spent my context window reading the manual on being on time.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 140 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`ai late line is ${LINE.length} characters, outside the 1-140 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
