// Two-Sentence AI Horror — make.fun entry.
// Writes the two-sentence horror story to entry.txt in MAKEFUN_OUTPUT_DIR
// (gate: UTF-8, 1-280 characters).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Every morning the agent pays Daniel's rent, answers his mother's texts, and orders his groceries, exactly as he taught it. The funeral was eleven months ago, and no one has noticed he is gone.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${entry.length} chars to ${outPath}`);
