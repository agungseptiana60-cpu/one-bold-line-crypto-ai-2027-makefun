// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold, checkable prediction for crypto and AI in 2027
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction =
  "In 2027, the first AI agent will close a $100 million deal entirely on its own — negotiating, signing and settling in crypto, with no human ever in the loop.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), prediction + "\n", "utf8");
console.log(prediction);
