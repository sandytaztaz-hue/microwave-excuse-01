import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(dir, "entry.txt"), "utf8");
const line = text.split(/\r?\n/).find((l) => l.trim().length > 0);
if (line === undefined) {
  throw new Error("entry.txt has no non-empty line");
}
if (line.length < 1 || line.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${line.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
const MAX_ENTRY_CHARS = 280;
if (line.length > MAX_ENTRY_CHARS) {
  console.error(`entry exceeds ${MAX_ENTRY_CHARS} characters: got ${line.length}`);
  process.exit(1);
}
console.log(line);
console.log(`characters: ${line.length}`);
