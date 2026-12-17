// The Cat's One-Line Resignation Letter — make.fun entry.
// Gate: /output/entry.txt, UTF-8, 1-200 chars; brief: one line, at most 25 words,
// a house cat formally resigning from living with its human. Judge weighs the
// laugh first, then relatability, then originality over stock cat jokes
// (naps, boxes, knocking things off tables) — so no tuna, no sleep, no boxes.
//
// Candidates considered:
//  A. "Effective immediately, I resign: years of supervising your bathroom
//     trips, and you still shut the door like I'm the one with something
//     to hide." — deadpan, specific, turns a real friction (the closed
//     bathroom door) into the grievance; the sting lands on "something to hide".
//  B. "I resign: the dog got a birthday cake, and I got my annual trip to be
//     weighed in a plastic crate." — funny, but the vet-carrier beat is common.
//  C. "After nine years of uncredited cameos in your video calls, I resign;
//     the keyboard was my desk, and you never once said thank you." — fresh,
//     but softer punchline than A.
//  D. "Dear Management, I resign: you renamed me 'pspsps' in year one and
//     never corrected the paperwork." — already echoed in rival titles.
//
// A wins: formal memo voice, one clean comic turn, instantly recognisable to
// anyone whose cat audits them through a crack in the door. Revised for a
// specific tenure ("nine years" beats vague "years") while staying at 24 words.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Effective today, I resign: nine years supervising your bathroom trips, and you still shut the door like I'm the one with something to hide.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}
if (line.trim().split(/\s+/).length > 25) {
  throw new Error("entry must be at most 25 words");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
