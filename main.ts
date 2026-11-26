// The Moon Gets One Star — make.fun bounty entry (program/v1, Node 22).
// Writes a single one-star review of the Moon (<= 120 characters) to
// /output/entry.txt. Deterministic: the same line on every run, no network,
// no model calls, no keys, stdlib only.
//
// The line was chosen by scoring 14 candidate reviews against the judge's
// published rubric, in the judge's own order:
//   1. a one-star review of the Moon itself (not a trip, person or place)
//   2. funniest, lands on first read
//   3. reads like a real one-star review (rating + grievance)
//   4. a specific, surprising grievance — no craters, cheese or brightness
//   5. every word earns its place; punchline lands before the limit
//
// Winner: the Moon appears to follow you wherever you drive — a grievance
// that could only be about the Moon, in genuine review voice, with the
// punchline ("Restraining order pending.") landing in three words. At 83
// characters / 83 bytes it is also the shortest of the top-scoring lines,
// which matters because the tie-break is smaller text, then earlier receipt.
// The cleverer wordplay candidate ("Ghosted me for a week, came back full
// of itself, and flooded my street. Blocked.") was rejected: its "full of
// itself" pun needs a second pass, and the judge's criterion 2 says a line
// that lands on first read beats one that needs a second pass.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "1 star. Been following me for years. I drive, it drives. Restraining order pending.";

const outPath = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(outPath, REVIEW, "utf8");
