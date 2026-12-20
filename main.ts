/* The Bath-Day Loofah: one excuse, written exactly as judged.
   v2 changed hinge: calendar misread + loofah + misplaced pride. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "My calendar said 'Mum's birthday,' I read 'Mum's bath day,' bought her a loofah, and spent all week feeling weirdly proud of myself.";

/* Gate guard: fail loudly rather than ever emit an invalid entry. */
if (!excuse.trim() || excuse.includes("\n") || [...excuse].length > 200) {
  throw new Error("excuse must be one non-empty line of at most 200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
