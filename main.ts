// Entry for u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870:
// writes one original defense of a weird food combo to /output/entry.txt.
// Deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original line defending soy sauce on vanilla ice cream.
// Creative choice: the defense leans on a concrete flavor reason - salt and
// umami deepen the vanilla the way salt deepens caramel - and sells it with
// a family metaphor ("caramel's cooler older brother") plus a dare, so the
// humour comes from the argument itself rather than shock value.
const line =
  "Soy sauce on vanilla ice cream sounds like a dare, but the salt turns plain vanilla into caramel\u2019s cooler older brother \u2014 one spoonful and you\u2019ll never go back.";

// Gate: entry.txt must be UTF-8 text of 1 to 199 characters, not only
// whitespace - an entry outside the gate is never judged. The file holds
// the line plus one trailing newline, so the whole file is checked.
const content = line + "\n";
assert.ok(content.length >= 1 && content.length <= 199, `entry.txt gate is 1-199 characters; this entry is ${content.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, content, "utf8");

// Read the file back and verify it holds exactly the entry content: a
// silent short write or a stray character would otherwise go unnoticed.
const written = readFileSync(outPath, "utf8");
assert.equal(written, content, "entry.txt does not round-trip the entry content");
console.error(`wrote ${content.length}-character entry to ${outPath}`);
