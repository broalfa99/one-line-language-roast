// One-Line Language Roast — make.fun bounty entry.
//
// Writes a single original one-line roast of a programming language to
// /output/entry.txt, exactly as the competition's gate requires: UTF-8
// text, 1 to 160 characters, not only whitespace, one line.
//
// The joke: Python's whitespace is syntax, so the roast treats indentation
// as structural engineering — "load-bearing" — and the punch lands in the
// last words, a badly stacked shelf collapsing on one stray space.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Python: indentation is load-bearing — one stray space and the whole program collapses like a badly stacked shelf.";

function main(): void {
  // Enforce the competition's gate locally: 1 to 160 characters.
  if (!(LINE.length >= 1 && LINE.length <= 160)) {
    throw new Error(`line is ${LINE.length} chars, gate needs 1-160`);
  }
  if (!LINE.trim()) {
    throw new Error("line must not be only whitespace");
  }
  if (LINE.includes("\n")) {
    throw new Error("line must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
  // 113 characters: one line, inside the 1–160 gate, no trailing newline
  // (the gate counts characters, and the file is the line itself).
  console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
}

main();
