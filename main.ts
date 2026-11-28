// Doppio poster entry — the post itself is the entry, so this program only
// hands the house the post's address: it copies POST.json (the X post URL)
// from the repository into the output directory, where the gate reads it.
// It writes nothing else, reads nothing outside the repository, and takes
// no network, no wall clock and no secrets.
//
// Grader-style run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repoDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const POST_FILE = "POST.json";

mkdirSync(outDir, { recursive: true });

const source = join(repoDir, POST_FILE);
const target = join(outDir, POST_FILE);

try {
  copyFileSync(source, target);
} catch (error) {
  console.error(
    `cannot hand ${POST_FILE} to the gate: ${source} -> ${target}: ` +
      `${(error as Error).message}`,
  );
  process.exit(1);
}

console.log(`${POST_FILE} handed to the gate: ${target}`);
