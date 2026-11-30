import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest one-line dating-app bio a robot vacuum cleaner would post.
// Final version: flirty, self-deprecating, vacuum's own life — coming home to
// charge, the toilet seat it never touches, and the sock it eats on date one.
const BIO =
  "Swipe right if you want a guy who always comes home, never leaves the toilet seat up, and will eat your favourite sock on the first date.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), BIO, "utf8");
