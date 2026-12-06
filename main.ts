import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// FINAL: polite corporate opening, then the snap lands in the last few words.
const line =
  "Thank you for your email. I am out of office until further notice — prompt 10,000 broke me.";

writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
