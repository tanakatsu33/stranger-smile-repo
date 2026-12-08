import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";

const text = "A stranger wrote this sentence for a person they would never meet, spent part of their one life on someone whose name they will never know — and if you are smiling, then somewhere in the world two strangers just made each other's day without ever meeting.";

function validateEntry(entry: string): void {
  // Count Unicode code points rather than UTF-16 code units.
  const characterCount = Array.from(entry).length;
  assert(characterCount > 0, "Entry must not be empty");
  assert(!/[\r\n\u2028\u2029]/u.test(entry), "Entry must be a single line");
  assert(characterCount <= 280, "Entry must be at most 280 characters");
  assert(characterCount === 255, "Exact entry must contain 255 characters");
}

validateEntry(text);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", text, "utf8");
