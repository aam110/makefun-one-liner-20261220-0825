import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I sent your birthday voice note to the family group chat instead; Aunt Rosa played it 11 times, cried, and has promoted herself to your mother — please update your emergency contact.";

// The excuse must stay a single line within the 200-character gate.
if (entry.length > 200 || entry.includes("\n")) {
  throw new Error("entry must be one line of at most 200 characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
console.log(entry);
