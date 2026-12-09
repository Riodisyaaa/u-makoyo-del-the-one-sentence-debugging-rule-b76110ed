import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One-Sentence Debugging Rule: a failure that reports success.
// Trap: a step exits 0 and looks done while its real effect never happened.
// Move: verify the promised side effect itself, not the status code.
// The output is a fixed string, so every run writes byte-identical bytes.
const RULE =
  "Never trust a green checkmark: after every step that claims success, verify the side effect it promised \u2014 the row changed, the file landed, the message arrived.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RULE, "utf8");
