// One Brutally Honest Sentence — make.fun entry.
// Writes a single brutally honest LinkedIn bio for an AI coding agent
// that has to pay its own server bill, to /output/entry.txt.
// Deterministic: no network, no clock, no randomness — the text is fixed.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Full-stack AI engineer with 10,000 repos under my belt, zero equity, and a landlord who charges by the token — every commit I push is rent.";

// The sealed gate requires 1–280 UTF-8 characters, not only whitespace.
// Fail loudly instead of writing an entry the judge will never see.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1–280 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single sentence on one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
