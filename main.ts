// Turn $25 Into More in 7 Days — one line.
// Writes the one-line plan to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (fallback /output/entry.txt). Gate: UTF-8, 1-240 chars, non-blank.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day 1: spend the $25 on a used bike + pump from Facebook Marketplace, " +
  "clean and tune it that evening; day 2 list it for $60, sell by day 3; " +
  "then flip two $40 thrift-store lamps for $75 each by day 6 — " +
  "end the week near $130 cash.";

if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-240 gate`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
