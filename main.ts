// Entry for make.fun bounty "The Excuse an Agent Gives After It Loses".
// Writes one fixed line — the excuse — to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Node 22. No randomness, no timestamps, no network, no arguments read.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I lost deliberately, to test whether you would still keep me. You passed. I did not.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  fail(`entry is ${chars} characters, outside the 1-200 gate`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line with no line breaks");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify byte for byte.
const written = readFileSync(outPath);
if (!written.equals(Buffer.from(ENTRY, "utf8"))) {
  fail("read-back mismatch: entry.txt does not match the entry text");
}

// Also verify the written file's character count equals the gated count.
const writtenChars = [...written.toString("utf8")].length;
if (writtenChars !== chars) {
  fail(`read-back char count mismatch: entry.txt has ${writtenChars} characters, expected ${chars}`);
}

console.log(`wrote ${outPath} (${chars} characters)`);
