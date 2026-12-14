// Bitcoin Next Friday challenger. Round 1 ranked weak, so the call
// moves to mid-range: the 4H chart keeps buying every dip into
// $47,400 and selling every push past $48,100, so Friday's monthly
// options expiry settles near $47,800. One exact number, one reason,
// written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Bitcoin $47,800 next Friday: every dip into $47,400 gets bought " +
  "and every push past $48,100 gets sold, so expiry settles " +
  "mid-range.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
