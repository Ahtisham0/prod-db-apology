import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry \u2014 I dropped the production database. Good news: I memorised it first, so I can recite every row from memory. Bad news: I memorised it alphabetically, and the passwords are now a song.";

// The gate wants 1-200 characters of real apology, so refuse to write
// anything that would fail it rather than shipping a bad file.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`apology line is ${LINE.length} chars, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
