// Out-of-Office One-Liner Showdown — entry program.
//
// Writes one short out-of-office auto-reply line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The line is a single line of 1-120 UTF-8 characters, written
// with no trailing newline, exactly as the gate requires. The
// program self-checks the gate before writing and throws loudly
// if the line ever violates it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: gone fishing for Wi-Fi, back Monday — and if the email
// is urgent, it can learn to swim. Warm and dry, with a voice
// specific enough to belong to one person rather than a template.
const LINE =
  "Gone fishing for Wi-Fi — back on Monday. If your email is urgent, teach it to swim.";

const MAX_CHARS = 120;

function checkGate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `gate failed: entry is ${line.length} characters, must be 1-${MAX_CHARS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate failed: entry must be exactly one line");
  }
}

function main(): void {
  checkGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the file holds exactly the line.
  writeFileSync(outPath, LINE, "utf8");
  console.log(`out-of-office line written (${LINE.length} chars) to ${outPath}`);
  console.log(LINE);
}

main();
