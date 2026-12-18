import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, at most 280 characters: the fridge at midnight,
// framed as a dating app the narrator keeps returning to.
const OPENER =
  "At midnight, opening the fridge is a dating app: I swipe past the leftovers, reject everything healthy, ";

// The punch: the one option the narrator swore off is the one
// that gets the message, which is the whole midnight confession.
const PUNCH = "and message the cheese I swore I was over.";

function validateEntry(entry: string): string {
  if (entry.length < 1 || entry.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
  }
  if (!entry.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
  const sentenceEnds = entry.match(/[.!?]/g) ?? [];
  if (sentenceEnds.length !== 1) {
    throw new Error(`entry must be one sentence, got ${sentenceEnds.length} endings`);
  }
  return entry;
}

const entry = validateEntry(OPENER + PUNCH);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
