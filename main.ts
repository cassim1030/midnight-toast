import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Midnight Chilli-Honey Peanut Toast
One thick slice of white bread, toasted until golden and crisp at the edges. Spread on 1 tbsp butter, then a generous 1 tbsp smooth peanut butter, edge to edge. Drizzle 1 tsp honey in slow ribbons and scatter a pinch of chilli flakes. Grill for 30 seconds, until the honey bubbles, the edges darken, and the peanut butter turns glossy. Eat at once, standing in the kitchen, while it is still crackling — salty, sweet and warm, the crunch giving way to silk, with a slow heat that wakes you up. Five minutes, no skill, one grill.`;

const MIN_CHARS = 1;
const MAX_CHARS = 600;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

if (RECIPE.length < MIN_CHARS || RECIPE.length > MAX_CHARS) {
  throw new Error(
    `entry length ${RECIPE.length} outside gate ${MIN_CHARS}-${MAX_CHARS} characters`,
  );
}
if (RECIPE.trim().length === 0) {
  throw new Error("entry is blank");
}

writeFileSync(outPath, RECIPE, "utf-8");

// Read the file back and compare byte-for-byte: a partial or failed write
// must fail loudly instead of shipping a truncated recipe.
const written = readFileSync(outPath, "utf-8");
if (written !== RECIPE) {
  throw new Error("read-back mismatch: entry.txt does not match the recipe");
}
if (written.length < MIN_CHARS || written.length > MAX_CHARS) {
  throw new Error(
    `written entry length ${written.length} outside gate ${MIN_CHARS}-${MAX_CHARS} characters`,
  );
}
console.log(`wrote ${outPath} (${RECIPE.length} characters)`);
