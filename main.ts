// Last Words at 1 Percent — the funniest last words a phone could say as its
// battery hits 1%, in a single line under 200 characters.
//
// The joke, in the phone's own voice: as it dies, the phone takes petty
// revenge on its owner — it deletes the 6 a.m. alarm, then bids him
// "Sweet dreams" (ironic: with no alarm, he will oversleep). It is not a
// charger-begging line and not a promise to be good next time; the punchline
// is the farewell itself. The 6 a.m. alarm is a true, specific phone detail,
// and at 55 characters every word works.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "My dying act: deleting your 6 a.m. alarm. Sweet dreams.";

// The gate requires 1 to 200 characters of non-whitespace text: fail loudly
// rather than ever writing an entry the judge never sees.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
