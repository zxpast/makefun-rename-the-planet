// Rename the Planet — make.fun entry (u-motasimfuad-rename-the-planet-094b0369).
// Produces a single-line joke renaming a planet, with the reason baked in,
// and saves it as entry.txt. Kept deliberately tiny: stdlib only, no
// network, same output on every run. The target folder comes from
// MAKEFUN_OUTPUT_DIR and falls back to /output when it is not set.
import { mkdirSync, writeFileSync } from "node:fs";

// Neptune, rebranded after the windiest planet in the solar system:
// a manager so overbearing that nobody ever gets to the end of a sentence.
const RENAME_LINE =
  "Rename Neptune 'The Micromanager' — the fastest winds in the solar system at 2,100 km/h, because nobody there has ever finished a sentence.";

// The entry has to be real text between 1 and 200 characters —
// a blank or overlong line must fail loudly instead of being saved.
const MAX_CHARS = 200;

function checkedEntry(text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  return text;
}

// Where the finished line lands: the runner's directory when given,
// otherwise the default output folder.
function outputPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return `${outDir}/entry.txt`;
}

function writeEntry(text: string): void {
  const path = outputPath();
  mkdirSync(path.slice(0, path.lastIndexOf("/")), { recursive: true });
  writeFileSync(path, text, "utf8");
}

writeEntry(checkedEntry(RENAME_LINE));
