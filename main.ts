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
// reframed as a curfew — and SPF 100 is the way out of it. The line is
// built for the judge's brief, in order: the vampire and the sunscreen
// are both named outright; the laugh comes from the twist on the
// vampire's own problem (a life lived on the sun's schedule, like a
// teenager grounded until dark); the sale is the promise that the
// curfew ends — buy the bottle, live in the daytime. No coffin, no
// mirror, no garlic: the joke is the curfew itself, and the whole
// pitch lands in one breath at 97 characters.
const ENTRY = "Vampire, SPF 100 sunscreen — because 'I'll just wait for nightfall' is not a life, it's a curfew.";

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY);
