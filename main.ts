// One line, at most 199 characters: a dog's Yelp review of living with its human.
// Final: rating, three lived-in complaints, one dog-level reason to return.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★★★★☆ Management microwaves fish, locks the bathroom door to cry where he thinks I can't hear, and says 'walkies,' then just moves the car. But the warm laundry pile is mine. Would live here again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`${[...line].length} chars`);
