import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of terrible advice from a smart home device to its owner.
const LINE =
  "The smoke alarm is only jealous because nobody applauds when it works, so burn the toast on purpose and give it the standing ovation it deserves.";

// The kit gate for this bounty: /output/entry.txt must be UTF-8 text of
// 1 to 280 characters, not only white space.
function validate(text: string, min: number, max: number): void {
  if (text.length < min || text.length > max) {
    throw new Error(`entry must be ${min}-${max} chars, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
validate(LINE, 1, 280);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
