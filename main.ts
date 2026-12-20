/* The Bath-Day Loofah — a misread calendar, a loofah, and misplaced pride. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "My calendar said 'Mum's birthday,' I read 'Mum's bath day,' bought her a loofah, and spent all week feeling weirdly proud of myself.";

function assertUsable(text: string): void {
  if (text.length === 0) throw new Error("excuse must not be empty");
  if (text.includes("\n")) throw new Error("excuse must be a single line");
  if (text.length > 200) throw new Error("excuse exceeds 200 characters");
}

assertUsable(excuse);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), excuse + "\n", "utf8");
