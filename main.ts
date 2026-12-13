// The excuse your Wi-Fi gave for dropping the connection.
// make.fun bounty: The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping.
//
// The entry is one line, at most 200 characters, written by this
// program to entry.txt in the output directory. It runs on the
// standard library only: no network, no clock, no randomness, so the
// same run always writes the same bytes. The gate wants 1 to 200
// characters; this line is 172, and the program refuses to write a
// line that breaks that limit instead of handing in a bad entry.
//
// Why this line: it speaks in the router's own voice — the neighbour's
// microwave at war with the 2.4GHz band, 14 devices screaming at once,
// blinking red since Tuesday — with the twist up front (dropped
// mid-call) instead of a generic "signal was weak" line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join as joinPath } from "node:path";

const EXCUSE =
  "Sorry I dropped you mid-call: the neighbour's microwave declared war on my 2.4GHz band, all 14 of your devices screamed at once, and I have been blinking red since Tuesday.";

if (EXCUSE.length < 1 || EXCUSE.length > 200 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse must be 1-200 characters, got ${EXCUSE.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(joinPath(outputDir, "entry.txt"), EXCUSE, "utf8");
