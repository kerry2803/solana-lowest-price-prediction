import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "SOL falls to $54.00 as the break of $58.62 opens the way to the December 5 low of $53.02.";

// Tournament winner (C8): beat C4 1.40-0.60, C9 1.70-0.30, C10 1.50-0.50.
// Fail fast if the call ever breaks the 1-180 char gate.
if (entry.length < 1 || entry.length > 180 || entry.trim().length === 0) {
  throw new Error(`entry violates the 1-180 char gate: ${entry.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
