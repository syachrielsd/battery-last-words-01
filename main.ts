import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Winning line (SCREENING.md): the phone dies taking the user's secrets
// with it — an inversion of the will-reading stock move, not a use of it.
const LINE = "I die with all your passwords. You never wrote any of them down.";

// Gate guard: fail loudly instead of writing an entry the scorer rejects.
if (LINE.length < 1 || LINE.length > 199 || LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error(`entry line fails gate: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, LINE, "utf8");
  // Read back: the file on disk must be byte-identical to the line.
  if (readFileSync(`${dir}/entry.txt`, "utf8") !== LINE) {
    throw new Error("entry.txt read-back mismatch");
  }
}

try {
  writeEntry(outDir);
} catch {
  writeEntry("./out");
}
