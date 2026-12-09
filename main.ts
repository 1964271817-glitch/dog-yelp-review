// A Dog's One-Line Yelp Review — make.fun entry
// Writes one dog-written Yelp review (142 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Gate: UTF-8 text, 1-200 chars, not only whitespace, one line.
// The review is one dog's verdict on an ordinary day: the vacuum, the mailman,
// and the cheese it was saving — stars and punchline in a single breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. The vacuum roared at me for an hour, the mailman never came inside, and my human ate the cheese I was saving. Would not sniff again.";

// Gate checks, mirroring the competition's sealed scorer.
if (REVIEW.length === 0) {
  throw new Error("review must not be empty");
}
if (REVIEW.length < 1 || REVIEW.length > 200) {
  throw new Error(`review must be 1-200 characters, got ${REVIEW.length}`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("review must not be only whitespace");
}
if (REVIEW.includes("\n") || REVIEW.includes("\r")) {
  throw new Error("review must be a single line");
}
// No control characters other than the line breaks already rejected above:
// the gate reads the file as plain UTF-8 text, so nothing invisible may ride along.
if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(REVIEW)) {
  throw new Error("review must not contain control characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
console.log(`Wrote ${REVIEW.length} chars to ${join(outDir, "entry.txt")}`);
