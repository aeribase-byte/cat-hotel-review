// Cat Hotel Review: One Line, No Mercy — entry program.
// Writes the one-line cat hotel review to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Food: same kibble, no menu. Bed: warm till staff stole it. Service: slow, lap suite five stars. Would return — I live here.";

// The gate only accepts 1 to 159 characters, one line.
if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-159 chars, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
