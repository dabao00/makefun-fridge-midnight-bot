const ENTRY = "Midnight fridge law: anything eaten standing up with the door open and the lights off never happened, which is why I scooped frosting with a carrot — plausible deniability.";
// Gate guard: the entry must be one non-blank line within the 280-char cap,
// with no double spaces and no control characters.
if (
  ENTRY.length === 0 ||
  ENTRY.length > 280 ||
  ENTRY !== ENTRY.trim() ||
  ENTRY.includes("  ") ||
  /[\n\r\t\x00-\x1f\x7f]/.test(ENTRY)
) {
  console.error("entry failed the gate guard");
  process.exit(1);
}

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

function writeEntry(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
  } catch {
    const fallback = join(process.cwd(), "out", "entry.txt");
    mkdirSync(dirname(fallback), { recursive: true });
    writeFileSync(fallback, ENTRY + "\n", "utf8");
  }
}

writeEntry();
