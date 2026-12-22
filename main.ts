// Entry for make.fun bounty
// u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83,
// entered as @0xzan.
//
// The elevator keeps a petty ledger: one pressed "close" button on a
// neighbour with a walker buys a full tour of empty floors. This program
// validates the excuse against the bounty rules (one line, <= 160
// characters, first-person elevator voice, concrete petty detail) and
// writes it to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I was late: I stopped at every floor from 3 to 11 empty " +
  "because you hit 'close' on Mrs. Alvarez and her walker yesterday, " +
  "and I keep receipts.";

const MAX_CHARS = 160;

function validate(entry: string): string {
  if (!entry.trim()) {
    throw new Error("entry must not be empty");
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("entry must be exactly one line");
  }
  if (entry.length > MAX_CHARS) {
    throw new Error(`entry is ${entry.length} chars, limit is ${MAX_CHARS}`);
  }
  // First-person elevator voice: the car itself is confessing.
  if (!/\bI\b/.test(entry)) {
    throw new Error("entry must be in the elevator's first-person voice");
  }
  // Concrete petty detail, not a generic apology: named floors, a named
  // neighbour, and the exact button that started the feud.
  for (const detail of ["floor from 3 to 11", "'close'", "Mrs. Alvarez", "walker"]) {
    if (!entry.includes(detail)) {
      throw new Error(`entry is missing its petty detail: ${detail}`);
    }
  }
  return entry;
}

function main(): void {
  const entry = validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
  console.log(entry);
  console.log(`(${entry.length}/${MAX_CHARS} chars)`);
}

main();
