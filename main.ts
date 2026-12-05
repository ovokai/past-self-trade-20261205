// One Line to Your Past Self Before That Trade
// make.fun competition: u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966
//
// This program writes exactly one line of text to <OUT_DIR>/entry.txt:
// a warning from tomorrow's self to yesterday's self, moments before
// opening a 10x leveraged Bitcoin long at $52,500 on 2026-12-05 —
// hours before BTC flushed to ~$43,300.
//
// Zero dependencies: Node.js standard library only. Deterministic:
// the same line is written on every run, byte for byte.
//
// Why this line: on 2026-12-05 Bitcoin flushed from about $52,500 to
// about $43,300 inside 24 hours — a ~17% drop that liquidated leveraged
// longs. The line names the exact entry ($52,500), the exact flush
// ($43,300), and the exact mistake (10x leverage), so it reads as a
// message to one specific past self before one specific trade, not as
// generic trading advice. The joke lands because it is also true:
// closing the long was the whole trade.

import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Step 1 — Fix the line.
// The line is a constant, not generated or random, so every run — local,
// sandboxed, first or tenth — produces identical output bytes.
const LINE =
  "Hey, it\u2019s you from tomorrow: that 10x long at $52,500 is about to meet $43,300 \u2014 close it now and go touch grass instead.";

// Step 2 — Resolve the output directory.
// The grader mounts its output directory at MAKEFUN_OUTPUT_DIR (/output).
// Locally we fall back to ./output next to this file, so the program can
// be run and checked by hand without any environment setup.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

// Step 3 — Prepare the output directory.
// Create it (recursively) if it does not exist yet. Then clear only its
// CONTENTS: stale files from an earlier run must not linger, but the
// directory itself is never removed or re-permissioned — in the grading
// sandbox it is a mount point owned by the harness.
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// Step 4 — Validate the line before writing it.
// The sealed scorer accepts UTF-8 text of 1 to 280 characters that is not
// only whitespace, and the brief demands exactly one line: no paragraphs,
// no explanations. Refuse to write anything that breaks those rules.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-280`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

// Step 5 — Write the entry file and make it readable.
// The file holds the line and nothing else (no trailing newline), so the
// bytes the judge reads are exactly the line above. chmod 0644 keeps the
// file world-readable after any copy that might carry read-only bits.
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);

// Step 6 — Report what was written.
// Print the line to stdout so a human (or a log) can see the entry, plus
// its character count as a sanity check against the 280-character gate.
console.log(LINE);
console.log(`(${LINE.length} characters -> ${outPath})`);
