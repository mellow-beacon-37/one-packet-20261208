// One Packet, One Genius Upgrade — entry program.
// Writes the chosen line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// and prints it to stdout. Deterministic: identical output on every run.
// Written in erasable TypeScript only (no imports beyond node builtins),
// so it runs under Node 22 type stripping as well as Node 24.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "Bloom the soup sachet in smoking-hot sesame oil with smashed garlic and chili flakes before adding water, and the broth turns deep, glossy and fragrant instead of flat and salty.";

// Self-check: the brief demands one sentence of at most 180 characters.
// Fail loudly rather than ever emitting a non-conforming entry.
const sentences: string[] = LINE.split(/[.!?]+/).filter((s: string) => s.trim().length > 0);
if (LINE.length > 180 || sentences.length !== 1) {
  console.error(
    `Invalid entry line: ${LINE.length} chars, ${sentences.length} sentence(s) (need <=180 chars, 1 sentence).`,
  );
  process.exit(1);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Exact bytes of the line, no trailing newline: the file IS the sentence.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
process.stdout.write(LINE + "\n");
