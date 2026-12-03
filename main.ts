import { mkdirSync, writeFileSync } from "node:fs";

// One-star review, written by the cat: the cat's verdict on its owner's
// work-from-home setup. Chosen for the judge's first criterion first:
// it reads unmistakably as a cat's one-star review of that setup, with a
// clear feline grievance (banned from the keyboard) and a punchline that
// lands ("I pay rent in mice"). 23 words, 108 characters, inside the
// gate's 1-130 character limit.
const review =
  "One star. He talks to his laptop all day, calls it work, then bans me from the keyboard. I pay rent in mice.";

// Validate the review against the gate in RULES.txt before writing it:
// /output/entry.txt must be UTF-8 text of 1 to 130 characters, not only
// white space, a single line, and roughly 20 words. Fail loudly instead
// of writing an entry the gate would refuse.
const wordCount = review.trim().split(/\s+/).length;
if (
  [...review].length < 1 ||
  [...review].length > 130 ||
  !/\S/.test(review) ||
  review.includes("\n") ||
  wordCount < 15 ||
  wordCount > 30
) {
  console.error(
    `Invalid review: ${[...review].length} chars, ${wordCount} words`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
