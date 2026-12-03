// The One Percent Excuse — make.fun bounty u-pad1221-the-one-percent-excuse-81abf91a
// The entry is one line: the excuse a laptop gives as it dies at one percent battery.
// Node 22+, no dependencies, no network. Writes entry.txt to $OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I held on at one percent longer than your New Year's resolutions did, so this is officially the most committed relationship I've ever had.";

// Gate self-check (competition gate: /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space, and the entry is a single line).
// Fail loudly here rather than shipping an entry the sealed scorer refuses.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`gate failed: line is ${chars} characters, must be 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("gate failed: line is only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("gate failed: line must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
