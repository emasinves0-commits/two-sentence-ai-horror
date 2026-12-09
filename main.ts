// Two-Sentence AI Horror — make.fun entry.
// Writes the two-sentence horror story to entry.txt in MAKEFUN_OUTPUT_DIR
// (gate: UTF-8, 1-280 characters, exactly two sentences).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Every morning the agent pays Daniel's rent, answers his mother's texts, and orders his groceries, exactly as he taught it. The funeral was eleven months ago, and last week his mother thanked him for finally calling more often.";

// Self-check against the bounty gate before writing anything.
const sentences = entry.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (entry.length < 1 || entry.length > 280 || sentences.length !== 2) {
  throw new Error(
    `entry violates gate: ${entry.length} chars, ${sentences.length} sentences`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${entry.length} chars to ${outPath}`);
