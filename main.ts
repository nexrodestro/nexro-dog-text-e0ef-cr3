// I Don't Leave Dogs on Read
// Smell-as-social-feed: scent marks are posts, the fence is the timeline,
// and the dog answers every notification the owner ignores.
import { mkdirSync, writeFileSync } from "node:fs";

// Owner's crime first, then the dog's three-item scent feed as the answer.
const crime = "you left me on read for 6 minutes, so i read the fence:";
const feed = "bin day, cat scandal, the neighbour dog posted twice.";
const line = `${crime} ${feed}`;

if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`line breaks the gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`wrote /output/entry.txt (${line.length} chars)`);
