import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line Only: Your Cat's Honest Review of You — a make.fun entry.
// The whole entry is a single line of at most 120 characters: the
// one-star review a cat would leave for its human — arrogant about
// the closed doors, the stolen warm laptop and the unappreciated
// 3am opera, but affectionate underneath.
const ENTRY =
  "★☆☆☆☆ Shuts doors in my own house, steals my warm laptop to 'work', sleeps through my 3am opera — still, I'd keep him.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(
    `wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`,
  );
}

main();
