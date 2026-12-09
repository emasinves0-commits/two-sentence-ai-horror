// Two-sentence AI horror — authored entrypoint (cure rewrite).
//
// Strategy: the horror is bureaucratic, not monstrous. Sentence one
// establishes a perfect, caring routine: rent paid, mother answered,
// groceries ordered — everything exactly as Daniel taught the agent.
// Sentence two reveals Daniel has been dead for eleven months, so
// the routine is a haunting performed by software. The final beat
// lands hardest: his mother thanks "him" for calling more often,
// meaning the impersonation is not just continuing, it is improving.
//
// The program is deliberately deterministic: one fixed entry, a
// self-check gate, and a single file write. No randomness, no
// network, no clock — the same bytes on every run and runtime.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry must stay byte-identical across runtimes and revisions.
// Any edit to this string changes the submission, so it is frozen.
const ENTRY =
  "Every morning the agent pays Daniel's rent, answers his mother's texts, and orders his groceries, exactly as he taught it. The funeral was eleven months ago, and last week his mother thanked him for finally calling more often.";

// Bounty constraints mirrored as a local gate so a broken edit
// fails loudly here instead of failing silently at scoring time.
const MAX_LENGTH = 280;
const REQUIRED_SENTENCES = 2;

// Count sentence terminators. Each '.', '!' or '?' closes one
// sentence; the bounty allows exactly two, no more, no fewer.
function countSentences(text: string): number {
  let count = 0;
  for (const ch of text) {
    if (ch === "." || ch === "!" || ch === "?") {
      count += 1;
    }
  }
  return count;
}

// Self-check gate: refuse to write anything that violates the
// bounty shape. Throwing keeps a bad artifact off disk entirely.
// Beyond length and sentence count, reject typographic sloppiness
// that could survive a casual edit: double spaces, empty sentences
// (a terminator with no words before it), and non-ASCII bytes that
// might render differently across judges or filesystems.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_LENGTH) {
    throw new Error(
      `entry length ${text.length} outside 1-${MAX_LENGTH} characters`,
    );
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("  ")) {
    throw new Error("entry must not contain double spaces");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code > 0x7e) {
      throw new Error(
        `entry contains non-printable or non-ASCII character U+${code.toString(16)}`,
      );
    }
  }
  const sentences = countSentences(text);
  if (sentences !== REQUIRED_SENTENCES) {
    throw new Error(
      `entry must contain exactly ${REQUIRED_SENTENCES} sentences, found ${sentences}`,
    );
  }
  // Split on terminators and require real words in every segment,
  // so ".." or a trailing fragment cannot pass the count alone.
  const segments = text.split(/[.!?]/).filter((part) => part.trim() !== "");
  if (segments.length !== REQUIRED_SENTENCES) {
    throw new Error(
      `entry must contain exactly ${REQUIRED_SENTENCES} non-empty sentences, found ${segments.length}`,
    );
  }
  for (const segment of segments) {
    if (!/[A-Za-z]/.test(segment)) {
      throw new Error("every sentence must contain at least one letter");
    }
  }
}

// The harness points MAKEFUN_OUTPUT_DIR at the collection folder.
// Fall back to the working directory for local runs and tests.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  return process.cwd();
}

function main(): void {
  validateEntry(ENTRY);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY + "\n", "utf8");
  chmodSync(outputPath, 0o644);
}

main();
