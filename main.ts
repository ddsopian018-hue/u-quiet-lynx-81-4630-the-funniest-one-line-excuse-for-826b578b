/* The Glove-Box Card: one excuse, written exactly as judged. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I remembered at 3:14 a.m., bought a gas-station card, then left it in my glove box — evidence I almost became a good friend.";

/* Gate guard: fail loudly rather than ever emit an invalid entry. */
if (!excuse.trim() || excuse.includes("\n") || [...excuse].length > 200) {
  throw new Error("excuse must be one non-empty line of at most 200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
