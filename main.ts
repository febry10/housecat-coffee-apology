import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My sincerest apologies: your keyboard was so thirsty it drank my coffee before I could, so next time hide your drinks somewhere I can't reach, like your dignity.";

// One single sentence: the housecat's apology for knocking a full cup of
// coffee onto a keyboard, with no genuine regret anywhere in it.
// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters.
// Exactly one sentence: a single terminal full stop, no other sentence ends.
const sentenceEnds = (LINE.match(/[.!?]/g) ?? []).length;
if (sentenceEnds !== 1 || !LINE.endsWith(".")) {
  throw new Error(
    `entry line must be exactly one sentence (got ${sentenceEnds} sentence ends)`,
  );
}

if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 200) {
  throw new Error(
    `entry line must be a single line of 1 to 200 characters (got ${LINE.length})`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
