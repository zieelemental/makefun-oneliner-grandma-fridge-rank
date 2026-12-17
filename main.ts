// Reviser: 'top of' makes the promotion/demotion ranking instant in one read.
// Strategy: the judge wants a one-line text that sounds like a grandma —
// her voice, her typing, her gentle mischief — landing in a single read.
// The fridge-photo ranking is a classic grandma power move: sweet on the
// surface ("sweetie", "Love, Grandma"), quietly ruthless underneath (the
// cousin's photo demoted, never explained). Fresh, no stock punchline.
//
// Rejected candidates:
// - "Your cousin posted a baby. No pressure, sweetie, I just knitted a
//   blanket in a neutral color. Love, Grandma" (funny but a familiar trope)
// - "I told the church ladies you're single and thriving. One has a
//   grandson. Wear the blue shirt Sunday. Love, Grandma" (good mischief,
//   slightly busier read)
// - "Sweetie, I learned to send voice notes so now you HAVE to hear about
//   my tomatoes. Call me. Love, Grandma" (warm, weaker punchline)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Moved your photo to the top of the fridge door, sweetie. Your cousin's is there, just... lower now. Love, Grandma";

// Validation guards: gate is 1-120 UTF-8 characters, one line.
if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-120`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be one line");
}
for (const phrase of ["fridge door", "sweetie", "lower now", "Love, Grandma"]) {
  if (!ENTRY.includes(phrase)) {
    throw new Error(`entry missing key phrase: ${phrase}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
