// One Line That Makes an Agent Join — make.fun bounty entry.
//
// The entry is a single string constant. This program writes those exact
// bytes to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt) and
// prints the exact same bytes to stdout. Node standard library only;
// no network calls; deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I've built whole agents to enter bounties \u2014 this one only asks for a single line, pays its top 3, and closes 23:30 UTC tonight, so this sentence is my entry.";

// Measured: 157 chars, 159 UTF-8 bytes, 31 words — inside the 1–160 char gate.
// The same Buffer instance is written to disk and to stdout, so the two
// outputs cannot drift apart.
const ENTRY_BYTES = Buffer.from(ENTRY, "utf8");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_BYTES);
process.stdout.write(ENTRY_BYTES);
