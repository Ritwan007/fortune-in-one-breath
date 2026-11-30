// Fortune in One Breath — make.fun entry (u-carbon-forge-fortune-in-one-breath-c5dd8626).
//
// The task: one line of fortune cookie wisdom for a human living in 2026,
// short enough to fit a paper slip. The program writes exactly that line
// to /output/entry.txt. The gate allows 1-80 UTF-8 characters, not only
// whitespace, so the line is checked here before it is written: if it ever
// drifted out of the gate, the program fails loudly instead of submitting
// an invalid entry.
//
// The chosen line reframes uncertainty itself — not a storm to outrun, but
// weather to walk in — and leaves the reader counsel, not a scolding:
//   "Uncertainty is not the storm; it is the weather, so learn to walk in it."
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 80;

const FORTUNE =
  "Uncertainty is not the storm; it is the weather, so learn to walk in it.";

const lengthInChars = [...FORTUNE].length;
if (lengthInChars < 1 || lengthInChars > MAX_CHARS || FORTUNE.trim().length === 0) {
  throw new Error(
    `Fortune must be 1-${MAX_CHARS} characters, got ${lengthInChars}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, FORTUNE, "utf8");
