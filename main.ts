// Release Notes From Real Life — make.fun bounty entry.
// Writes one brutally honest changelog line to /output/entry.txt.
// Deterministic: the same constant string on every run. No network,
// no randomness, no clock, no reads outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: a doomscrolling bedtime bug. Flat release-note tone,
// concrete time (2:14 a.m.), punchline last, never explained.
const ENTRY =
  "v2.0.3 — Bedtime [BUG-1187]: user scrolled to 2:14 a.m. searching for nothing and found it.";

// Output path: the grader's /output/entry.txt by default. For local runs
// ENTRY_OUTPUT overrides it, so nothing outside the repo is touched.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
