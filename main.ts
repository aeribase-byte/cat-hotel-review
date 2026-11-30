// Entry for the make.fun bounty "Cat Hotel Review: One Line, No Mercy".
// A brutally honest one-line hotel review, written by the cat who lives there,
// saved to /output/entry.txt. The bounty gate allows 1-159 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const review =
  "Food: same kibble, no menu. Bed: warm till staff stole it. Service: slow, lap suite five stars. Would return — I live here.";

// Gate check: the review must fit in a single line of 1-159 characters.
// Anything longer would break the one-line format the bounty asks for,
// so the check runs before anything is written to disk.
const MIN_LENGTH = 1;
const MAX_LENGTH = 159;

if (review.length < MIN_LENGTH || review.length > MAX_LENGTH) {
  console.error(
    `entry rejected: review is ${review.length} chars, gate requires ${MIN_LENGTH}-${MAX_LENGTH}`,
  );
  process.exit(1);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, review, "utf8");
console.log(`wrote ${review.length} chars to ${outPath}`);
