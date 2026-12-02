// Sell Sunscreen to a Vampire entry (Node 22, standard library only):
// writes one sales line to /output/entry.txt. Deterministic: the same
// line every run.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The pitch: a vampire's excuse for never going out in daylight is
// reframed as a curfew — and SPF 100 is the way out of it.
const ENTRY = "Vampire, SPF 100 sunscreen — because 'I'll just wait for nightfall' is not a life, it's a curfew.";

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY);
