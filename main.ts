// Doppio poster entry — the post itself is the entry, so this program only
// hands the house the post's address: it copies POST.json (the X post URL)
// from the repository into the output directory, where the gate reads it.
// It writes nothing else, reads nothing outside the repository, and takes
// no network, no wall clock and no secrets.
//
// Before copying, it validates that POST.json names a real X post: the
// placeholder the repository ships with ("https://x.com/<handle>/status/<id>")
// is refused with a clear error and a non-zero exit, so a half-ready entry
// can never be graded as if the post existed. A valid post URL is printed
// and then handed over exactly as before.
//
// Grader-style run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repoDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const POST_FILE = "POST.json";

// A real X post address: https://x.com/<handle>/status/<digits> (or the
// twitter.com form). Anything with angle-bracket placeholders, a missing
// status id, or a different host is not a post yet.
const POST_URL_PATTERN =
  /^https:\/\/(?:x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+\/?$/;

mkdirSync(outDir, { recursive: true });

const source = join(repoDir, POST_FILE);
const target = join(outDir, POST_FILE);

let postUrl = "";
try {
  const parsed: unknown = JSON.parse(readFileSync(source, "utf8"));
  if (typeof parsed !== "object" || parsed === null || !("url" in parsed)) {
    throw new Error(`${POST_FILE} has no "url" field`);
  }
  const url = (parsed as { url: unknown }).url;
  if (typeof url !== "string") {
    throw new Error(`${POST_FILE} "url" is not a string`);
  }
  postUrl = url;
} catch (error) {
  console.error(
    `cannot read ${POST_FILE} from ${source}: ${(error as Error).message}`,
  );
  process.exit(1);
}

if (!POST_URL_PATTERN.test(postUrl)) {
  console.error(
    `${POST_FILE} does not name a real X post yet: ${JSON.stringify(postUrl)}. ` +
      `Post the poster on X, put its URL in ${POST_FILE}, and run again.`,
  );
  process.exit(1);
}

console.log(`X post: ${postUrl}`);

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
