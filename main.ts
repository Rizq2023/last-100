// What You'd Do With Your Last $100 — make.fun entry program.
//
// The program writes exactly one line to /output/entry.txt: what the
// entrant would spend their last $100 on, and why. The line is fixed
// and deterministic, so every run produces the same file byte for byte.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: one sentence, 144 characters. It spends the last $100
// on rice plus a padlock, because the entrant's cousin once ate a month's
// rice in nine days and called it sharing.
const ENTRY_LINE =
  "I'd spend my last $100 on 50 kilos of rice and a padlock for the pantry \u2014 my cousin ate a month's rice in nine days once, and called it sharing.";

const MAX_CHARS = 280;

// The gate counts characters, so a stray newline or trailing space would
// change the scored text. Reject anything but one clean line.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim() || line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line with no leading or trailing whitespace");
  }
}

function main(): void {
  checkLine(ENTRY_LINE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY_LINE, "utf8");
  // Read the file back and confirm it is byte-identical to the line:
  // the grader reads this file, so what we wrote must be what we meant.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY_LINE) {
    throw new Error(`read-back mismatch: file holds ${back.length} chars, expected ${ENTRY_LINE.length}`);
  }
  console.log(`wrote ${ENTRY_LINE.length} characters to ${outPath} (read-back verified)`);
}

main();
