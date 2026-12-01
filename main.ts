// The Useless Invention Pitch Tank — entry program.
// Writes one deadpan pitch line to /output/entry.txt, deterministically.
//
// makefun anchor 54b78cb9bea11ff0dcc715af2ff815075f5d8255 round 34430557
// (kit init anchor: drand round 34430557, verified against the
//  competition's quicknet chain before the root commit was made.)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Investors, meet the NapAlarm: an alarm clock that waits until you're finally asleep, then wakes you up to report how well you were sleeping — because rest is far too important to leave unmonitored.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
